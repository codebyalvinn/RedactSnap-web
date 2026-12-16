import { Suspense } from "react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { CheckoutLoader } from "@/components/sections/CheckoutLoader";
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
import { CaptureScene } from "@/components/sections/story/CaptureScene";
import { ChapterBreak } from "@/components/sections/story/ChapterBreak";
import { EditorScene } from "@/components/sections/story/EditorScene";
import { HudScene } from "@/components/sections/story/HudScene";
import { Latency } from "@/components/sections/story/Latency";
import { PrivacyScene } from "@/components/sections/story/PrivacyScene";
import { RecallScene } from "@/components/sections/story/RecallScene";
import { RedactScene } from "@/components/sections/story/RedactScene";
import { ShelfScene } from "@/components/sections/story/ShelfScene";
import { ShortcutScene } from "@/components/sections/story/ShortcutScene";
import { SkipLink } from "@/components/ui/SkipLink";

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
        {/* Each boundary hydrates as its own short task instead of one long one for the whole page. */}
        <Suspense><ShortcutScene /></Suspense>
        <Suspense><ChapterBreak number={1} name="Capture" line="Select it. The rest is done for you." /></Suspense>
        <Suspense><CaptureScene /></Suspense>
        <Suspense><RedactScene /></Suspense>
        <Suspense><Latency /></Suspense>
        <Suspense><ChapterBreak number={2} name="Review" line="You always get the last word." /></Suspense>
        <Suspense><HudScene /></Suspense>
        <Suspense><ChapterBreak number={3} name="Recall" line="Nothing good gets lost." /></Suspense>
        <Suspense><ShelfScene /></Suspense>
        <Suspense><RecallScene /></Suspense>
        <Suspense><ChapterBreak number={4} name="Edit" line="Some secrets only you can spot." /></Suspense>
        <Suspense><EditorScene /></Suspense>
        <Suspense><Features /></Suspense>
        <Suspense><ChapterBreak number={5} name="Privacy" line="It stays between you and your Mac." /></Suspense>
        <Suspense><PrivacyScene /></Suspense>
        <Suspense><PrivacyBento /></Suspense>
        <Suspense><Pricing /></Suspense>
        <Suspense><Download /></Suspense>
        <Suspense><FAQ /></Suspense>
      </main>
      <Footer />
      <CheckoutLoader />
    </>
  );
}
