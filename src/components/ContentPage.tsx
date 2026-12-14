import PageShell from "@/components/PageShell";
import MdxRenderer from "@/components/MdxRenderer";
import { getPage } from "@/lib/pages";

interface ContentPageProps {
  slug: string;
  eyebrow: string;
  children?: React.ReactNode;
}

/** A page whose body comes from content/pages/<slug>.md */
export default function ContentPage({ slug, eyebrow, children }: ContentPageProps) {
  const page = getPage(slug);
  return (
    <PageShell eyebrow={eyebrow} title={page.title}>
      <div className="max-w-2xl space-y-8">
        {children}
        <MdxRenderer source={page.content} />
      </div>
    </PageShell>
  );
}
