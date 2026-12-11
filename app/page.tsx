import HeroZoom from "@/components/HeroZoom";
import ProcessSection from "@/components/ProcessSection";
import SplitShowcase from "@/components/SplitShowcase";
import WorkGrid2D from "@/components/WorkGrid2D";
import FooterReveal from "@/components/FooterReveal";

export default function Home() {
  return (
    <main className="relative bg-carbon">
      <HeroZoom />
      <ProcessSection />
      <SplitShowcase />
      <WorkGrid2D />
      <FooterReveal />
    </main>
  );
}
