import { MessageCircle, Mail, MapPin } from 'lucide-react';

const WHATSAPP_NUMBER = '971558006787';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const EMAIL = 'hilinevoyager@gmail.com';

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-background border-t border-border">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-18">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-beige mb-4">
            Reach Us
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">
            Contact
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-border" />
            <div className="w-1 h-1 rounded-full bg-accent" />
            <div className="h-px w-16 bg-border" />
          </div>
        </div>

        {/* Contact Items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {/* WhatsApp */}
          <div className="bg-background p-10 text-center group">
            <div className="flex justify-center mb-5">
              <MessageCircle size={20} strokeWidth={1} className="text-beige" />
            </div>
            <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
              WhatsApp
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif text-lg text-foreground hover:text-beige transition-colors duration-300"
            >
              +971 55 800 6787
            </a>
          </div>

          {/* Email */}
          <div className="bg-background p-10 text-center group">
            <div className="flex justify-center mb-5">
              <Mail size={20} strokeWidth={1} className="text-beige" />
            </div>
            <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
              Email
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="font-serif text-lg text-foreground hover:text-beige transition-colors duration-300 break-all"
            >
              {EMAIL}
            </a>
          </div>

          {/* Location */}
          <div className="bg-background p-10 text-center">
            <div className="flex justify-center mb-5">
              <MapPin size={20} strokeWidth={1} className="text-beige" />
            </div>
            <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
              Location
            </p>
            <p className="font-serif text-lg text-foreground">
              Dubai, UAE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
