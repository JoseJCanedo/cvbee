import Link from "next/link";
import { CONTACT_EMAIL, SWARM_PHONE } from "@/lib/constants";

/** Who to call about a swarm. Shows the phone number once SWARM_PHONE is set. */
export default function SwarmContact() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-semibold tracking-tight text-xl mb-2">Who to contact about a swarm</h2>
      {SWARM_PHONE && (
        <p className="text-2xl font-bold">
          <a href={`tel:${SWARM_PHONE}`}>{SWARM_PHONE}</a>
        </p>
      )}
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}?subject=Swarm`} className="text-accent underline break-all">{CONTACT_EMAIL}</a>{" "}
        or use the <Link href="/contact" className="text-accent underline">contact page</Link>.
      </p>
    </div>
  );
}
