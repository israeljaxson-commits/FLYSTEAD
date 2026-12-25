import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { guides } from "@/lib/guides";

type PageProps = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return { title: "Page not found | Flystead Travel" };
  return {
    title: `${guide.title} | Flystead Travel`,
    description: guide.summary,
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();

  return (
    <>
      <SiteHeader active="guides" />
      <main className="article-page">
        <article className="container article">
          <p className="eyebrow"><Link href="/guides">Travel guides</Link></p>
          <h1>{guide.title}</h1>
          <p className="article-summary">{guide.summary}</p>
          <p className="article-date">Last updated <time dateTime={guide.updated}>{new Date(`${guide.updated}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}</time></p>
          {guide.sections.map(({ heading, paragraphs, list }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs?.map((text) => <p key={text}>{text}</p>)}
              {list && <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          {guide.sources && (
            <section>
              <h2>Official sources</h2>
              <ul>{guide.sources.map(({ label, url }) => <li key={url}><a href={url} target="_blank" rel="noopener">{label}</a></li>)}</ul>
              <p className="article-date">Rules can change. Check the official page before you travel.</p>
            </section>
          )}
          <div className="info-actions"><Link href="/#top">Search flights</Link><Link href="/guides">More guides</Link></div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
