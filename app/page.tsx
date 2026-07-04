import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { SelectedWork } from "@/components/SelectedWork";
import { Mentorship } from "@/components/Mentorship";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <SelectedWork />
      <Mentorship />
      <Contact />
      <Footer />
    </>
  );
}
