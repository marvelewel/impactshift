import Navbar from "./components/landing/Navbar";
import Hero from "./components/landing/Hero";
import SocialProof from "./components/landing/SocialProof";
import ValueProposition from "./components/landing/ValueProposition";
import HowItWorks from "./components/landing/HowItWorks";
import Moat from "./components/landing/Moat";
import FAQ from "./components/landing/FAQ";
import Footer from "./components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen font-sans bg-warm selection:bg-orange-burnt/20 selection:text-orange-burnt">
      <Navbar />
      <Hero />
      <SocialProof />
      <ValueProposition />
      <HowItWorks />
      <Moat />
      <FAQ />
      <Footer />
    </main>
  );
}
