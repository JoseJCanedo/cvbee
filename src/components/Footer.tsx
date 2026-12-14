import Link from "next/link";
import Image from "next/image";
import { CONTACT_EMAIL, FOOTER_LINKS, SITE_NAME } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/60">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr_1fr] gap-8 mb-10">

          {/* Brand */}
          <div>
            <span className="inline-flex rounded-full ring-2 ring-black dark:ring-yellow-400 bg-white dark:bg-amber-50/90 mb-3">
              <Image src="/favicon.svg" alt="CVBA logo" width={100} height={100} />
            </span>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              {SITE_NAME} — serving hobbyist and commercial beekeepers in the Chattahoochee Valley.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-semibold text-sm uppercase tracking-widest text-muted mb-4">Navigation</p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <p className="font-semibold text-sm uppercase tracking-widest text-muted mb-4">Connect</p>
            <div className="space-y-3">
              {CONTACT_EMAIL && (
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="block text-sm text-foreground/70 hover:text-accent transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-border">
          <p className="text-xs text-muted">
            © {year} {SITE_NAME}. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
