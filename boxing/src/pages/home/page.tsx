import SideRail from "./components/SideRail";
import TopBar from "./components/TopBar";
import SectionHero from "./components/SectionHero";
import SectionProof from "./components/SectionProof";
import SectionPrograms from "./components/SectionPrograms";
import SectionManifesto from "./components/SectionManifesto";
import SectionCoaches from "./components/SectionCoaches";
import SectionJoin from "./components/SectionJoin";
import Footer from "./components/Footer";

/**
 * Section tree (top → bottom):
 *  SideRail        — vertical desktop nav, off-grid F-pattern break
 *  TopBar          — minimal nav, CTA right
 *  SectionHero     — full-bleed duotone, bottom-left headline ladder
 *  SectionProof    — light bone slab + scrolling tag marquee + metric bento
 *  SectionPrograms — bento grid of classes pulled from the database
 *  SectionManifesto— full-bleed spray-orange color field
 *  SectionCoaches  — staggered duotone portraits from the database
 *  SectionJoin     — high-contrast spray CTA band + trial booking form
 *  Footer          — dark ink-900, Tokyo studio addresses
 */
export default function Home() {
  return (
    <main className="relative bg-ink-950 text-bone min-h-screen">
      <SideRail />
      <TopBar />
      <SectionHero />
      <SectionProof />
      <SectionPrograms />
      <SectionManifesto />
      <SectionCoaches />
      <SectionJoin />
      <Footer />
    </main>
  );
}