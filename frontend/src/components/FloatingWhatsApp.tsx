import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/971558006787';

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-13 h-13 rounded-full shadow-executive transition-transform duration-300 hover:scale-105 active:scale-95"
      style={{ backgroundColor: '#25D366', width: '52px', height: '52px' }}
    >
      <MessageCircle size={24} strokeWidth={1.5} color="#ffffff" />
    </a>
  );
}
