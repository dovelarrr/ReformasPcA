import { MessageSquare, FileText, Hammer } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const steps = [
  { icon: MessageSquare, num: "01", title: "Contactas", desc: "Escríbenos por WhatsApp o llámanos. Resolvemos dudas al momento." },
  { icon: FileText, num: "02", title: "Presupuesto", desc: "Te visitamos y entregamos un presupuesto claro y sin sorpresas." },
  { icon: Hammer, num: "03", title: "Ejecutamos", desc: "Equipo propio, plazos cumplidos y acabados de calidad garantizados." },
];

const Process = () => {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-16 ${visible ? "animate-fade-in" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <span className="text-sm font-semibold uppercase tracking-wider">Proceso</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Tu reforma en <span className="text-gradient-orange">3 pasos simples</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          {steps.map((s, i) => (
            <div
              key={s.num}
              className={`relative text-center ${visible ? "animate-fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="relative inline-flex h-32 w-32 items-center justify-center mb-6">
                <div className="absolute inset-0 bg-gradient-orange rounded-full opacity-20 blur-xl" />
                <div className="relative h-32 w-32 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-orange">
                  <s.icon className="h-12 w-12 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 h-10 w-10 rounded-full bg-dark text-white font-display font-bold flex items-center justify-center text-sm">
                  {s.num}
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
