import Link from "next/link";
import { site } from "@/lib/content";

export function Header() {
  return (
    <header className="top">
      <Link href="/" className="name">{site.name}</Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#stage" className="wide">Stage</Link>
        <Link href="/#hire" className="wide">Work with me</Link>
        <Link href="/statement">Statement</Link>
        <Link href="/#contact" className="pill">Contact</Link>
      </nav>
    </header>
  );
}

/* Visible on previews only. Marks what Adi still needs to supply. */
export function Draft({ items }: { items: string[] }) {
  return (
    <aside className="draft">
      <b>To add. Only previews show this box.</b>
      <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </aside>
  );
}
