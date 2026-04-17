import { useEffect, useState } from "react";
import { MessageCircle, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { WHATSAPP_URL, PHONE_URL } from "@/lib/contact";
import heroImg from "@/assets/work-4.jpg";

const Hero = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dark pt-24">
      {/* Parallax background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${offset * 0.4}px) scale(1.1)`,
        }}
      >
        <img
          src={heroImg}
          alt="Reforma de cocina FC Reformas Vigo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-dark/60" />
      </div>

      {/* Glow accents */}
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] bg-primary/20 rounded-full blur-[120px] z-0 animate-float" />
      <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] bg-whatsapp/15 rounded-full blur-[120px] z-0 animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container relative z-10 py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="h-2 w-2 rounded-full bg-whatsapp animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Presupuesto en el mismo día</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            ¿Necesitas una <span className="text-gradient-orange">reforma</span> en Vigo?
          </h1>

          <p className="text-xl sm:text-2xl text-white/85 mb-4 font-light animate-fade-in" style={{ animationDelay: "0.25s" }}>
            Calidad, rapidez y resultados profesionales.
          </p>
          <p className="text-base sm:text-lg text-white/70 mb-10 animate-fade-in" style={{ animationDelay: "0.35s" }}>
            Te damos presupuesto en el mismo día — sin sobrecostes ni sorpresas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-fade-in" style={{ animationDelay: "0.45s" }}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 bg-gradient-whatsapp text-whatsapp-foreground px-8 py-5 rounded-full text-lg font-bold shadow-whatsapp hover:scale-105 transition-smooth animate-pulse-ring"
            >
              <MessageCircle className="h-6 w-6" />
              WhatsApp ahora
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-smooth" />
            </a>
            <a
              href={PHONE_URL}
              className="group inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-5 rounded-full text-lg font-bold hover:bg-white hover:text-dark transition-smooth"
            >
              <Phone className="h-6 w-6" />
              Llamar ahora
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            {["Sin sobrecostes", "Presupuesto gratis", "Profesionales en Vigo"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/85">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="h-12 w-7 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
          <div className="h-2 w-1 bg-white/70 rounded-full animate-float" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
