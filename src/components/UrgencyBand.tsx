import { MessageCircle, Phone, Flame } from "lucide-react";
import { WHATSAPP_URL, PHONE_URL } from "@/lib/contact";
import { useReveal } from "@/hooks/useReveal";

const UrgencyBand = () => {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="relative py-16 bg-gradient-orange overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 h-64 w-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 h-64 w-64 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>
      <div className="container relative">
        <div className={`flex flex-col lg:flex-row items-center justify-between gap-8 ${visible ? "animate-fade-in" : "opacity-0"}`}>
          <div className="flex items-center gap-5 text-white text-center lg:text-left">
            <div className="hidden sm:flex h-16 w-16 rounded-full bg-white/20 backdrop-blur-md items-center justify-center flex-shrink-0 animate-float">
              <Flame className="h-8 w-8" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/80 mb-1">⚡ Disponibilidad limitada</div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
                Plazas limitadas este mes en Vigo
              </h3>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary px-6 py-4 rounded-full font-bold shadow-elegant hover:scale-105 transition-smooth"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </a>
            <a
              href={PHONE_URL}
              className="inline-flex items-center justify-center gap-2 bg-dark text-white px-6 py-4 rounded-full font-bold hover:scale-105 transition-smooth"
            >
              <Phone className="h-5 w-5" />
              Llamar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UrgencyBand;
