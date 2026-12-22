import type { Metadata } from "next";
import Link from "next/link";
import Rosette from "@/components/Rosette";
import Statement from "@/components/Statement";
import { showDrafts, site, statement } from "@/lib/content";

export const metadata: Metadata = {
  title: "Statement of a life so far",
  description: "Films, food, sport, music and ideas, itemised like a card statement.",
};

export default function StatementPage() {
  const entries = statement.filter((e) => showDrafts || !e.draft);
  return (
    <main id="main" className="pink statement">
      <div className="inner">
        <div className="account">
          <div>
            <h1>Statement of a life so far</h1>
            <p className="intro">Work pays for this. Open an entry for the story, and dispute anything you disagree with.</p>
          </div>
          <div className="card" aria-hidden="true">
            <Rosette color="#f7c4cc" />
            <b>{site.name}</b><span>Member since birth</span>
          </div>
        </div>
        <Statement entries={entries} />
        <p className="balance"><span>Minimum payment due</span><b>One recommendation of yours</b></p>
        <p className="actions">
          <a className="button" href={`mailto:${site.email}?subject=${encodeURIComponent("You should watch, eat or read this")}`}>Send me one</a>
          <Link className="button plain" href="/">Back to the work</Link>
        </p>
      </div>
    </main>
  );
}
