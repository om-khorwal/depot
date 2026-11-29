import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import SignatureDishes from "@/components/sections/SignatureDishes";
import Menu from "@/components/sections/Menu";
import Experience from "@/components/sections/Experience";
import Testimonials from "@/components/sections/Testimonials";
import CinematicTransition from "@/components/sections/CinematicTransition";
import Visit from "@/components/sections/Visit";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <About />
      <SignatureDishes />
      <Menu />
      <Experience />
      <Testimonials />
      <CinematicTransition />
      <Visit />
      <Footer />
    </main>
  );
}
