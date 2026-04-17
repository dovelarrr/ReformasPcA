import { useEffect, useState } from "react";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { WHATSAPP_URL, PHONE_URL, PHONE_DISPLAY } from "@/lib/contact";

const navItems = [
  { label: "Servicios", href: "#servicios" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Trabajos", href: "#trabajos" },
  { label: "Contacto", href: "#contacto" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-dark/80 backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-dark p-1.5 flex items-center justify-center shadow-elegant">
            <img src={logo} alt="FC Reformas Vigo" className="h-full w-full object-contain" />
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="font-display font-bold text-white text-xl">FC Reformas</div>
            <div className="text-[10px] uppercase tracking-widest text-primary">Reformas en Vigo</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 hover:text-primary transition-smooth relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary hover:after:w-full after:transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={PHONE_URL}
            className="flex items-center gap-2 text-white/90 hover:text-primary transition-smooth text-sm font-semibold"
          >
            <Phone className="h-4 w-4" />
            {PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gradient-whatsapp text-whatsapp-foreground px-5 py-2.5 rounded-full text-sm font-semibold shadow-whatsapp hover:scale-105 transition-smooth"
          >
            <MessageCircle className="h-4 w-4" />
            Presupuesto rápido
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white p-2"
          aria-label="Menú"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-dark/95 backdrop-blur-xl border-t border-white/10 animate-fade-in">
          <div className="container py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-white/90 font-medium py-2"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PHONE_URL}
              className="flex items-center gap-2 text-white/90 font-semibold pt-2 border-t border-white/10"
            >
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gradient-whatsapp text-whatsapp-foreground py-3 rounded-full font-semibold"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
