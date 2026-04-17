import { Home, Bath, ChefHat, PaintRoller, Wrench, MessageCircle, ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";
import { useReveal } from "@/hooks/useReveal";

const services = [
  { icon: Home, title: "Reformas integrales", desc: "Transformamos tu vivienda completa, llave en mano." },
  { icon: Bath, title: "Baños", desc: "Diseño moderno, platos de ducha, mampara y sanitarios." },
  { icon: ChefHat, title: "Cocinas", desc: "Cocinas funcionales con acabados premium." },
  { icon: PaintRoller, title: "Pintura", desc: "Pintura interior y exterior con acabados perfectos." },
  { icon: Wrench, title: "Reparaciones", desc: "Pequeñas reformas y reparaciones del hogar." },
];

const Services = () => {
  const { ref, visible } = useReveal();
  return (
    <section id="servicios" ref={ref} className="py-24 bg-secondary">
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-14 ${visible ? "animate-fade-in" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <span className="text-sm font-semibold uppercase tracking-wider">Servicios</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Todo lo que tu hogar <span className="text-gradient-orange">necesita</span>
          </h2>
          <p className="text-muted-foreground text-lg">Reformamos en Vigo y alrededores con acabados de calidad.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group relative bg-background rounded-2xl p-8 shadow-card hover:shadow-elegant hover:-translate-y-2 transition-smooth overflow-hidden ${
                visible ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="absolute -top-10 -right-10 h-32 w-32 bg-primary/5 rounded-full group-hover:scale-150 transition-smooth" />
              <div className="relative">
                <div className="h-14 w-14 rounded-2xl bg-gradient-orange flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-smooth shadow-orange">
                  <s.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground mb-6">{s.desc}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-smooth"
                >
                  Pedir presupuesto
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`group bg-gradient-orange rounded-2xl p-8 shadow-orange hover:-translate-y-2 transition-smooth flex flex-col justify-between text-white ${
              visible ? "animate-fade-in" : "opacity-0"
            }`}
            style={{ animationDelay: `${services.length * 0.1}s` }}
          >
            <div>
              <MessageCircle className="h-10 w-10 mb-4" />
              <h3 className="font-display text-2xl font-bold mb-2">¿Tu reforma no está aquí?</h3>
              <p className="text-white/90">Cuéntanos tu proyecto y te asesoramos sin compromiso.</p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 font-bold">
              Hablar por WhatsApp
              <ArrowUpRight className="h-5 w-5 group-hover:rotate-45 transition-smooth" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
