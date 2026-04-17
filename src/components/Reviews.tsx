import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const reviews = [
  { name: "Manuel Dominguez", company: "Asecor Arcade SL", time: "Hace un año", text: "Quedé muy contento con mi reforma, recomendable 100%" },
  { name: "Paola Gonzales", company: "", time: "Hace un año", text: "Gente seria y muy profesional lo recomiendo al 100%" },
  { name: "Fabian Fuchs", company: "", time: "Hace un año", text: "Recomendable excelente calidad y precio." },
  { name: "Gestiones FT", company: "", time: "Hace un año", text: "Bastante económicos y buen trabajo realizado" },
  { name: "Pedro Hernández Bono", company: "", time: "Hace 9 meses", text: "Muy professional" },
  { name: "Sonia Polanco", company: "", time: "Hace 8 meses", text: "Quedé muy contenta con la reforma" },
  { name: "jose manuel sanchez regatos", company: "", time: "Hace un año", text: "Gente seria y muy profesional" },
];

const Reviews = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const { ref, visible } = useReveal();

  const next = useCallback(() => setIndex((i) => (i + 1) % reviews.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + reviews.length) % reviews.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next]);

  const onTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
    setTouchStart(null);
  };

  const r = reviews[index];

  return (
    <section id="resenas" ref={ref} className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 -left-40 h-96 w-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 -right-40 h-96 w-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container relative">
        <div className={`text-center mb-14 ${visible ? "animate-fade-in" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <Star className="h-4 w-4 fill-primary" />
            <span className="text-sm font-semibold">Reseñas verificadas</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-3">
            Lo que dicen <span className="text-gradient-orange">nuestros clientes</span>
          </h2>
          <p className="text-muted-foreground text-lg">5 estrellas en Google · Vigo</p>
        </div>

        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative">
            <div
              key={index}
              className="bg-secondary rounded-3xl p-8 sm:p-12 shadow-elegant animate-scale-in relative"
            >
              <Quote className="absolute top-6 right-6 h-16 w-16 text-primary/10" />
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-xl sm:text-2xl text-foreground font-medium leading-relaxed mb-6">
                "{r.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-gradient-orange flex items-center justify-center text-white font-bold text-lg">
                  {r.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="font-display font-bold text-foreground">{r.name}</div>
                  {r.company && <div className="text-sm text-primary font-medium">{r.company}</div>}
                  <div className="text-xs text-muted-foreground">{r.time}</div>
                </div>
              </div>
            </div>

            <button
              onClick={prev}
              aria-label="Anterior"
              className="absolute left-0 sm:-left-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-background border border-border shadow-card flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-smooth -translate-x-1/2 sm:translate-x-0"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              aria-label="Siguiente"
              className="absolute right-0 sm:-right-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-background border border-border shadow-card flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-smooth translate-x-1/2 sm:translate-x-0"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Ir a reseña ${i + 1}`}
                className={`h-2 rounded-full transition-smooth ${
                  i === index ? "w-8 bg-primary" : "w-2 bg-border hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
