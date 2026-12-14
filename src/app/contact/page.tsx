import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ContactForm from "@/components/ContactForm";
import SwarmContact from "@/components/SwarmContact";
import { CONTACT_EMAIL, MEETING_LOCATIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Chattahoochee Valley Beekeepers Association about membership, swarms or general questions.",
};

export default function ContactPage() {
  const siteKey = process.env.TURNSTILE_SITE_KEY;

  return (
    <PageShell eyebrow="Get in touch" title="Contact">
      <div className="grid gap-10 lg:grid-cols-2">
        {siteKey ? (
          <ContactForm siteKey={siteKey} />
        ) : (
          <p>
            Email us at <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline break-all">{CONTACT_EMAIL}</a>.
          </p>
        )}
        <div className="space-y-6">
          <SwarmContact />
          <div className="rounded-xl border border-border bg-card p-6 space-y-3">
            <h2 className="font-semibold tracking-tight text-xl">Where we meet</h2>
            {MEETING_LOCATIONS.map((l) => (
              <p key={l.id}>
                <a href={l.googleMapsUrl} className="font-medium underline">{l.name}</a>
                <span className="block text-sm text-muted">{l.address}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
