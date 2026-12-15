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
      <Nav />
      <main>
        <Hero />
        <ScrollDemo />
        <PrivacyBento />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
