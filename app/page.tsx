import CommandPalette from "@/components/CommandPalette";
import Cursor from "@/components/Cursor";
import FacetSection from "@/components/FacetSection";
import Footer from "@/components/Footer";
import Gutter from "@/components/Gutter";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import Build from "@/components/facets/Build";
import OffHours from "@/components/facets/OffHours";
import Ship from "@/components/facets/Ship";
import Stage from "@/components/facets/Stage";
import Tell from "@/components/facets/Tell";
import { facets } from "@/lib/data";

const sections = [Build, Ship, Tell, Stage, OffHours];

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Gutter />
      <Nav />
      <CommandPalette />
      <main>
        <Hero />
        <Marquee />
        {facets.map((facet, i) => {
          const Content = sections[i];
          return (
            <FacetSection key={facet.id} facet={facet} index={i}>
              <Content />
            </FacetSection>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
