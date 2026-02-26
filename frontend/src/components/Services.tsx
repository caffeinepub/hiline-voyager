import { Car, MapPin, Anchor, Compass } from 'lucide-react';

const services = [
  {
    icon: Car,
    title: 'Airport Transfers',
    description: 'Discreet arrival and departure coordination across UAE airports.',
  },
  {
    icon: MapPin,
    title: 'Private Chauffeur',
    description: 'Trip-based, full-day, or multi-day exclusive arrangements.',
  },
  {
    icon: Compass,
    title: 'Desert Experiences',
    description: 'Curated desert journeys with seamless planning.',
  },
  {
    icon: Anchor,
    title: 'Private Yacht Charters',
    description: 'Refined yacht experiences, private or shared.',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
        style={{
          backgroundImage: `url('/assets/generated/services-bg.dim_1920x600.jpg')`,
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-background/80" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-beige mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">
            Our Services
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-border" />
            <div className="w-1 h-1 rounded-full bg-accent" />
            <div className="h-px w-16 bg-border" />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-background p-10 md:p-14 group hover:bg-card transition-colors duration-400"
              >
                <div className="mb-6">
                  <Icon
                    size={18}
                    strokeWidth={1}
                    className="text-beige"
                  />
                </div>
                <div className="h-px w-8 bg-border mb-6 group-hover:w-16 transition-all duration-500" />
                <h3 className="font-serif text-xl md:text-2xl text-foreground mb-4 tracking-wide">
                  {service.title}
                </h3>
                <p className="font-sans text-sm font-light text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
