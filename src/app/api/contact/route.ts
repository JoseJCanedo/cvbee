import { CONTACT_EMAIL } from "@/lib/constants";

const LIMITS = { name: 100, email: 200, message: 3000 };
const MAX_PER_HOUR = 5;
const recent = new Map<string, number[]>(); // per server instance

const fail = (error: string, status: number) => Response.json({ error }, { status });

function rateLimited(ip: string): boolean {
  const cutoff = Date.now() - 3_600_000;
  const hits = (recent.get(ip) ?? []).filter((t) => t > cutoff);
  hits.push(Date.now());
  recent.set(ip, hits);
  return hits.length > MAX_PER_HOUR;
}

export async function POST(request: Request) {
  const { TURNSTILE_SECRET_KEY, RESEND_API_KEY, CONTACT_FROM } = process.env;
  if (!TURNSTILE_SECRET_KEY || !RESEND_API_KEY || !CONTACT_FROM) {
    return fail("The form is not set up yet. Please email us instead.", 503);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (rateLimited(ip)) return fail("Too many messages. Please try again later.", 429);

  const form = await request.formData().catch(() => null);
  if (!form) return fail("Invalid request.", 400);
  const field = (key: string) => String(form.get(key) ?? "").trim();

  if (field("company")) return Response.json({ ok: true }); // honeypot

  const token = field("cf-turnstile-response");
  if (!token) return fail("Please complete the spam check.", 400);
  const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
  }).then((r) => r.json());
  if (!check.success) return fail("The spam check failed. Please try again.", 403);

  const [name, email, message] = [field("name"), field("email"), field("message")];
  const tooLong = name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message;
  if (!name || !message || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || tooLong) {
    return fail("Please check your name, email and message.", 400);
  }

  // The recipient is chosen here, never by the visitor.
  const routes: Record<string, string | undefined> = {
    general: process.env.CONTACT_TO_GENERAL,
    membership: process.env.CONTACT_TO_MEMBERSHIP,
    swarm: process.env.CONTACT_TO_SWARM,
  };
  const topic = Object.hasOwn(routes, field("topic")) ? field("topic") : "general";

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: routes[topic] || CONTACT_EMAIL,
      reply_to: email,
      subject: `[CVBA ${topic}] message from ${name.replace(/[\r\n]/g, " ")}`,
      text: `From: ${name} <${email}>\nTopic: ${topic}\n\n${message}`,
    }),
  });

  return sent.ok ? Response.json({ ok: true }) : fail("The message could not be sent.", 502);
}
