import Hero from "../components/sections/Hero";
import VideoGrid from "../components/sections/VideoGrid";
import Services from "@/components/sections/Services";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />|
      <VideoGrid />
      <Services />
      <About />
      <Contact />
    </main>
  );
}
