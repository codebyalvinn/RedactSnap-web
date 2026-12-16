import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { CheckoutLoader } from "@/components/sections/CheckoutLoader";
import { DetectionScan } from "@/components/sections/DetectionScan";
import { Download } from "@/components/sections/Download";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { JsonLd } from "@/components/ui/JsonLd";
import { Nav } from "@/components/sections/Nav";
import { Pricing } from "@/components/sections/Pricing";
import { PrivacyBento } from "@/components/sections/PrivacyBento";
import { ShortcutScene } from "@/components/sections/story/ShortcutScene";
import { SkipLink } from "@/components/ui/SkipLink";
import { ScrollDemo } from "@/components/sections/ScrollDemo";

export default function Home() {
  return (
    <>
      <JsonLd />
      <SkipLink />
      <AmbientBackground />
      <RevealOnScroll />
      <Nav />
      <ChapterNav />
      <main>
        <Hero />
        <ShortcutScene />
        <ScrollDemo />
        <DetectionScan />
        <Features />
        <PrivacyBento />
        <Pricing />
        <Download />
        <FAQ />
      </main>
      <Footer />
      <CheckoutLoader />
    </>
  );
}
