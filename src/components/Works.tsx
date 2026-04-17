import { useReveal } from "@/hooks/useReveal";
import w1 from "@/assets/work-1.jpg";
import w2 from "@/assets/work-2.jpg";
import w3 from "@/assets/work-3.jpg";
import w4 from "@/assets/work-4.jpg";
import w5 from "@/assets/work-5.jpg";
import w6 from "@/assets/work-6.jpg";
import w7 from "@/assets/work-7.jpg";
import w8 from "@/assets/work-8.jpg";

const works = [
  { src: w4, title: "Cocina moderna", desc: "Acabado mármol y madera natural" },
  { src: w5, title: "Salón completo", desc: "Reforma integral con suelo de madera" },
  { src: w1, title: "Cocina en blanco", desc: "Diseño funcional y luminoso" },
  { src: w6, title: "Baño minimalista", desc: "Plato de ducha y mampara cristal" },
  { src: w2, title: "Salón comedor", desc: "Espacios diáfanos y elegantes" },
  { src: w3, title: "Espejo decorativo", desc: "Detalles que marcan la diferencia" },
  { src: w7, title: "Salón clásico", desc: "Reforma con acabados en madera" },
  { src: w8, title: "Pared rústica", desc: "Ladrillo visto y acabado tradicional" },
];

const Works = () => {
  const { ref, visible } = useReveal();
  return (
    <section id="trabajos" ref={ref} className="py-24 bg-dark">
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-14 ${visible ? "animate-fade-in" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary rounded-full px-4 py-2 mb-4">
            <span className="text-sm font-semibold uppercase tracking-wider">Portfolio</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Nuestros <span className="text-gradient-orange">trabajos</span>
          </h2>
          <p className="text-white/70 text-lg">Reformas reales en Vigo. Calidad que se ve.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {works.map((w, i) => (
            <div
              key={i}
              className={`group relative aspect-square rounded-2xl overflow-hidden cursor-pointer ${
                visible ? "animate-scale-in" : "opacity-0"
              } ${i % 5 === 0 ? "lg:col-span-2 lg:row-span-2 lg:aspect-auto" : ""}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <img
                src={w.src}
                alt={w.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-60 group-hover:opacity-90 transition-smooth" />
              <div className="absolute inset-x-0 bottom-0 p-5 translate-y-2 group-hover:translate-y-0 transition-smooth">
                <div className="font-display font-bold text-white text-lg">{w.title}</div>
                <div className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-smooth">{w.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
