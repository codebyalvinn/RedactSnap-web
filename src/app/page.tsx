import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { ScrollDemo } from "@/components/sections/ScrollDemo";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ScrollDemo />
      </main>
    </>
  );
}
