import { useState } from "react";
import { z } from "zod";
import { MessageCircle, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { WHATSAPP_URL, PHONE_URL, PHONE_DISPLAY, ADDRESS } from "@/lib/contact";
import { useReveal } from "@/hooks/useReveal";
import { toast } from "sonner";

const REFORM_TYPES = [
  "Reforma integral",
  "Reforma de baño",
  "Reforma de cocina",
  "Pintura",
  "Reparaciones",
] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Nombre demasiado corto").max(80),
  reformType: z.enum(REFORM_TYPES, { errorMap: () => ({ message: "Selecciona un tipo de reforma" }) }),
  message: z.string().trim().min(5, "Cuéntanos un poco más").max(800),
});

const Contact = () => {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState<{ name: string; reformType: string; message: string }>({
    name: "",
    reformType: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    const text = `Hola, soy ${parsed.data.name}. Estoy interesado/a en: ${parsed.data.reformType}. ${parsed.data.message}`;
    const url = `https://wa.me/34686566356?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    toast.success("Abriendo WhatsApp...");
  };

  return (
    <section id="contacto" ref={ref} className="py-24 bg-secondary">
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-14 ${visible ? "animate-fade-in" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-4">
            <span className="text-sm font-semibold uppercase tracking-wider">Contacto</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Pide tu <span className="text-gradient-orange">presupuesto gratis</span>
          </h2>
          <p className="text-muted-foreground text-lg">Te respondemos en menos de 24h.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className={`bg-background rounded-3xl p-8 lg:p-10 shadow-elegant ${visible ? "animate-fade-in-left" : "opacity-0"}`}>
            <form onSubmit={onSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nombre</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={80}
                  required
                  placeholder="Tu nombre"
                  className="w-full px-5 py-4 bg-secondary border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Tipo de reforma</label>
                <select
                  value={form.reformType}
                  onChange={(e) => setForm({ ...form, reformType: e.target.value })}
                  required
                  className="w-full px-5 py-4 bg-secondary border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth appearance-none bg-no-repeat bg-[right_1.25rem_center] pr-12"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23FF6B00' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e\")",
                  }}
                >
                  <option value="" disabled>Selecciona una opción</option>
                  {REFORM_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Mensaje</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  maxLength={800}
                  required
                  rows={4}
                  placeholder="Cuéntanos qué reforma necesitas..."
                  className="w-full px-5 py-4 bg-secondary border border-border rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth resize-none"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-orange text-white px-8 py-5 rounded-xl font-bold text-lg shadow-orange hover:scale-[1.02] transition-smooth"
              >
                {sent ? <CheckCircle2 className="h-5 w-5" /> : <Send className="h-5 w-5 group-hover:translate-x-1 transition-smooth" />}
                Solicitar presupuesto
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-border grid grid-cols-2 gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gradient-whatsapp text-whatsapp-foreground py-3 rounded-xl font-semibold hover:scale-105 transition-smooth"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp
              </a>
              <a
                href={PHONE_URL}
                className="flex items-center justify-center gap-2 bg-dark text-white py-3 rounded-xl font-semibold hover:scale-105 transition-smooth"
              >
                <Phone className="h-5 w-5" /> Llamar
              </a>
            </div>
          </div>

          {/* Map */}
          <div className={`flex flex-col gap-4 ${visible ? "animate-fade-in-right" : "opacity-0"}`}>
            <div className="rounded-3xl overflow-hidden shadow-elegant flex-1 min-h-[400px] bg-background">
              <iframe
                title="Ubicación FC Reformas Vigo"
                src="https://www.google.com/maps?q=Av.+do+Alcalde+de+Lavadores,+Lavadores,+36214+Vigo,+Pontevedra&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="bg-background rounded-2xl p-6 shadow-card">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-orange flex items-center justify-center flex-shrink-0 shadow-orange">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-display font-bold text-foreground text-lg">FC Reformas</div>
                  <div className="text-sm text-muted-foreground mb-2">{ADDRESS}</div>
                  <div className="text-sm font-semibold text-primary">Trabajamos en Vigo y alrededores</div>
                  <a href={PHONE_URL} className="inline-flex items-center gap-2 mt-2 text-foreground font-semibold hover:text-primary transition-smooth">
                    <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
