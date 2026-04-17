import { Phone, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";
import { WHATSAPP_URL, PHONE_URL, PHONE_DISPLAY, ADDRESS } from "@/lib/contact";

const Footer = () => {
  return (
    <footer className="bg-dark text-white border-t border-white/10">
      <div className="container py-14">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-14 w-14 rounded-xl bg-dark p-1 border border-white/10">
                <img src={logo} alt="FC Reformas" className="h-full w-full object-contain" />
              </div>
              <div>
                <div className="font-display font-bold text-xl">FC Reformas</div>
                <div className="text-xs uppercase tracking-widest text-primary">Reformas en Vigo</div>
              </div>
            </div>
            <p className="text-white/60 text-sm">Reformas integrales, baños, cocinas y reparaciones en Vigo y alrededores.</p>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4 text-primary uppercase text-sm tracking-widest">Contacto</h4>
            <ul className="space-y-3 text-white/80 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>{ADDRESS}</span>
              </li>
              <li>
                <a href={PHONE_URL} className="flex items-center gap-3 hover:text-primary transition-smooth">
                  <Phone className="h-5 w-5 text-primary" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-whatsapp transition-smooth">
                  <MessageCircle className="h-5 w-5 text-whatsapp" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4 text-primary uppercase text-sm tracking-widest">Servicios</h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>Reformas integrales</li>
              <li>Reformas de baños</li>
              <li>Reformas de cocinas</li>
              <li>Pintura y pequeñas reparaciones</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-white/50 text-xs">
          <div>© 2026 FC Reformas — Todos los derechos reservados</div>
          <div>Reformas integrales en Vigo</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
