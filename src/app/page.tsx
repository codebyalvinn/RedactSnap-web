import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { CheckoutDialog } from "@/components/sections/CheckoutDialog";
import { DetectionScan } from "@/components/sections/DetectionScan";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/ui/JsonLd";
import { Nav } from "@/components/sections/Nav";
import { Pricing } from "@/components/sections/Pricing";
import { PrivacyBento } from "@/components/sections/PrivacyBento";
import { ScrollDemo } from "@/components/sections/ScrollDemo";

export default function Home() {
  return (
    <>
      <JsonLd />
      <AmbientBackground />
      <RevealOnScroll />
      <Nav />
      <main>
        <Hero />
        <ScrollDemo />
        <DetectionScan />
        <PrivacyBento />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <CheckoutDialog />
    </>
  );
}
