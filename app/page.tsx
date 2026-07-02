import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Proof from "./components/Proof";
import SocialProof from "./components/SocialProof";
import Fit from "./components/Fit";
import Services from "./components/Services";
import CaseStudy from "./components/CaseStudy";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Nav />
      <main>
        <Hero />
        <Proof />
        <SocialProof />
        <Fit />
        <Services />
        <CaseStudy />
        <Process />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
