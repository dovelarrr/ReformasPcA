import { useReveal } from "@/hooks/useReveal";

const items = [
  { emoji: "🏠", title: "Reformas completas", desc: "Integrales llave en mano" },
  { emoji: "⚡", title: "Rapidez", desc: "Plazos que se cumplen" },
  { emoji: "🧰", title: "Profesionales", desc: "Equipo propio cualificado" },
  { emoji: "⭐", title: "Clientes satisfechos", desc: "5 estrellas en Google" },
];

const SocialProof = () => {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="py-20 bg-secondary">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <div
              key={item.title}
              className={`bg-background rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-elegant hover:-translate-y-2 transition-smooth text-center ${
                visible ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="text-5xl mb-3">{item.emoji}</div>
              <div className="font-display font-bold text-lg text-foreground mb-1">{item.title}</div>
              <div className="text-sm text-muted-foreground">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
