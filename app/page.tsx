import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { IndexStats } from "@/components/sections/IndexStats";
import { MarqueeLine } from "@/components/sections/MarqueeLine";
import { Recognition } from "@/components/sections/Recognition";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Capabilities />
      <Experience />
      <Recognition />
      <MarqueeLine />
      <IndexStats />
      <Contact />
    </main>
  );
}
