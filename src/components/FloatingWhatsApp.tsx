import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";

const FloatingWhatsApp = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 h-16 w-16 rounded-full bg-gradient-whatsapp flex items-center justify-center shadow-whatsapp animate-pulse-ring hover:scale-110 transition-smooth"
    >
      <MessageCircle className="h-8 w-8 text-white" />
    </a>
  );
};

export default FloatingWhatsApp;
