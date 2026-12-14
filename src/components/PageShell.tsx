import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

interface PageShellProps {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}

export default function PageShell({ eyebrow, title, intro, children }: PageShellProps) {
  return (
    <>
      <NavBar />
      <main className="min-h-screen pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-6">
          <header className="mb-10 max-w-2xl">
            <p className="text-accent font-semibold tracking-widest text-sm uppercase mb-3">{eyebrow}</p>
            <h1 className="text-4xl font-semibold tracking-tight leading-tight">{title}</h1>
            {intro && <p className="mt-4 text-foreground/70 leading-relaxed">{intro}</p>}
          </header>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
