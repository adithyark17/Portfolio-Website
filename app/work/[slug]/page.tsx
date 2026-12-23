import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Figure from "@/components/figures";
import { Draft } from "@/components/ui";
import { cases, showDrafts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, c = cases.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params, at = cases.findIndex((x) => x.slug === slug);
  if (at < 0) notFound();
  const c = cases[at], next = cases[(at + 1) % cases.length];
  return (
    <main id="main" className="story">
      <div className="canary">
        <div className="inner split">
          <div><h1>{c.title}</h1><p className="intro">{c.summary}</p></div>
          <Figure name={c.slug} />
        </div>
      </div>
      <div className="inner body">
        <dl>{c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div>
          {c.story.map((s) => <section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}
          {showDrafts && <Draft items={c.draft} />}
          <p className="next">Next: <Link href={`/work/${next.slug}`}>{next.title}</Link></p>
          <p className="actions"><Link className="button" href="/#contact">Get in touch</Link></p>
        </div>
      </div>
    </main>
  );
}
