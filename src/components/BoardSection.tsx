import Link from "next/link";
import OfficerCard from "@/components/OfficerCard";
import { BOARD_MEMBERS, BOARD_OPEN_SEATS } from "@/lib/constants";

/** Board members, with placeholder cards for seats still being recruited. */
export default function BoardSection() {
  return (
    <section id="board" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-3">Leadership</p>
          <h2 className="text-3xl font-semibold tracking-tight mb-4">Board Members</h2>
          <p className="text-foreground/70 leading-relaxed">
            We are recruiting board members. Interested in helping guide the club?{" "}
            <Link href="/contact" className="text-accent underline">Contact us</Link>.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {BOARD_MEMBERS.map((member) => (
            <OfficerCard key={member.name} officer={member} />
          ))}
          {Array.from({ length: BOARD_OPEN_SEATS }, (_, i) => (
            <div key={i} className="rounded-xl border border-dashed border-border bg-card p-6 text-center">
              <div aria-hidden="true" className="mx-auto mb-4 w-20 h-20 rounded-full border-2 border-dashed border-border flex items-center justify-center text-2xl text-muted">
                ?
              </div>
              <p className="font-semibold">Open seat</p>
              <p className="text-sm text-muted mt-1">Now recruiting</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
