import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import UrgencyBand from "@/components/UrgencyBand";
import Process from "@/components/Process";
import Works from "@/components/Works";
import Contact from "@/components/Contact";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <SocialProof />
      <Reviews />
      <Services />
      <UrgencyBand />
      <Process />
      <Works />
      <Contact />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default Index;
