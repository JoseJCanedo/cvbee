import Link from "next/link";
import HexBackground from "@/components/HexBackground";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 lg:flex lg:items-center lg:min-h-[560px] lg:pt-16 lg:pb-0">
      <div className="absolute inset-0 pointer-events-none">
        <HexBackground className="absolute right-0 top-0 h-full w-3/4 md:w-1/2" opacity={0.6} />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-accent font-semibold tracking-widest text-xs uppercase mb-4">Columbus, Georgia</p>
          <h1 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight mb-4">
            {SITE_NAME}
          </h1>
          <p className="text-foreground/70 leading-relaxed mb-8 max-w-lg">{SITE_DESCRIPTION}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/join" className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm">
              Join the club
            </Link>
            <Link href="/swarm" className="px-6 py-3 border border-border text-foreground font-semibold rounded-lg hover:border-accent transition-colors text-sm">
              Found a swarm?
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
