import { MessageCircle, ArrowRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";
import { useReveal } from "@/hooks/useReveal";

const FinalCTA = () => {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="relative py-24 bg-gradient-dark overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-32 right-0 h-96 w-96 bg-whatsapp/15 rounded-full blur-[120px]" />

      <div className="container relative">
        <div className={`text-center max-w-3xl mx-auto ${visible ? "animate-fade-in" : "opacity-0"}`}>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Habla ahora con un <span className="text-gradient-orange">profesional</span> y empieza tu reforma
          </h2>
          <p className="text-white/70 text-lg mb-10">Presupuesto gratis, sin compromiso. Te respondemos hoy mismo.</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-gradient-whatsapp text-whatsapp-foreground px-10 py-6 rounded-full text-lg font-bold shadow-whatsapp hover:scale-105 transition-smooth animate-pulse-ring"
          >
            <MessageCircle className="h-6 w-6" />
            WhatsApp ahora
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-smooth" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
