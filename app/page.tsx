import Link from "next/link";
import Figure from "@/components/figures";
import PayTwice from "@/components/PayTwice";
import Receipt from "@/components/Receipt";
import Rosette from "@/components/Rosette";
import Thread from "@/components/Thread";
import { Draft } from "@/components/ui";
import Vinyl from "@/components/Vinyl";
import { alsoBuilt, brands, cases, hero, music, neobank, offers, recommendations, showDrafts, site, stage, stageDrafts, writing } from "@/lib/content";

const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export default function Home() {
  return (
    <main id="main">
      <Thread />
      <section className="hero">
        <div>
          <h1>{hero.title}</h1>
          <p className="intro">{hero.intro}</p>
          <p className="actions">
            <a className="button" href={site.booking ?? "#contact"}>{site.booking ? "Book a call" : "Get in touch"}</a>
            <a className="button plain" href="#work">See the work</a>
          </p>
          <p className="places">{hero.places}</p>
        </div>
        <div data-start><Rosette animate /></div>
      </section>

      <section id="work" data-stop="Authorised" className="inner">
        <h2>Work that had to hold up</h2>
        {cases.map((c) => (
          <article key={c.slug} className="case">
            <div>
              <h3><Link href={`/work/${c.slug}`}>{c.title}</Link></h3>
              <p>{c.summary}</p>
              <Link href={`/work/${c.slug}`} className="more" aria-label={`Read the story: ${c.title}`}>Read the story</Link>
            </div>
            <Figure name={c.slug} />
          </article>
        ))}
        <dl className="also">
          {alsoBuilt.map((a) => <div key={a.name}><dt>{a.name}</dt><dd>{a.text}</dd></div>)}
        </dl>
      </section>

      <section id="demo" data-stop="Captured" data-side="right" className="canary">
        <div className="inner split">
          <div>
            <h2>Go on, pay twice</h2>
            <p>Slow pages make people press the button again. Good payment systems recognise the second press as the same payment. Turn the protection off to see what happens without it.</p>
            {neobank.draft
              ? showDrafts && <Draft items={[`OK to feature your public repo here? Suggested text: “${neobank.text}”`]} />
              : <p>{neobank.text} <a href={neobank.href}>Read the code</a></p>}
          </div>
          <PayTwice />
        </div>
      </section>

      {(recommendations.length > 0 || showDrafts) && (
        <section className="inner quotes" data-stop="" data-side="right">
          <h2>From people I&apos;ve worked with</h2>
          {recommendations.map((r) => <figure key={r.name}><blockquote>{r.quote}</blockquote><figcaption>{r.name}<span>{r.role}</span></figcaption></figure>)}
          {!recommendations.length && <Draft items={["Three to five LinkedIn recommendations, word for word", "Each person's name, role and photo, with their OK"]} />}
        </section>
      )}

      <section id="stage" data-stop="Cleared" className="inner">
        <h2>I also explain it out loud</h2>
        <div className="talks">
          {stage.map((s) => <article key={s.where}><h3>{s.where}</h3><p className="role">{s.role}</p><p>{s.text}</p></article>)}
        </div>
        {showDrafts && <Draft items={stageDrafts} />}
        <h3 className="sub">Brands, and what I was to them</h3>
        <ul className="brands">
          {brands.map((b) => (
            <li key={b.name}><b>{b.href ? <a href={b.href}>{b.name}</a> : b.name}</b><span>{b.relation}</span><span>{b.text}</span></li>
          ))}
        </ul>
        {writing.length >= 3 && (
          <>
            <h3 className="sub">Writing and video</h3>
            <ul className="brands">{writing.map((w) => <li key={w.href}><b><a href={w.href}>{w.title}</a></b><span>{w.kind}</span></li>)}</ul>
          </>
        )}
      </section>

      <section className="pink teaser" data-stop="">
        <div className="inner split">
          <div>
            <h2>Everything else goes on the card</h2>
            <p>Films, food, sport, music, philosophy and a real fondness for credit cards. I keep a statement of it all.</p>
            <Link className="button" href="/statement">Read the statement</Link>
          </div>
          {(!music.draft || showDrafts) && <Vinyl link={music.link} note={music.draft ? "Stand-in video. The live site hides the record until you add your link." : undefined} />}
        </div>
      </section>

      <section id="hire" data-stop="Ready to settle" data-side="right" className="inner">
        <h2>Three ways to work with me</h2>
        <div className="offers">
          {offers.map((o) => (
            <article key={o.title}>
              <h3>{o.title}</h3><p>{o.text}</p><p className="role">{o.example}</p>
              <a href={mail(o.subject)} className="more">Email me about this</a>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="carbon">
        <div className="slot" data-end />
        <Receipt />
        <noscript><p className="inner">Write to me at {site.email}.</p></noscript>
      </section>
    </main>
  );
}
