export default function Hero() {
  const scrollToBooking = () => {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/generated/hero-bg.dim_1920x1080.jpg')`,
        }}
        aria-hidden="true"
      />

      {/* Dark Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(20,20,24,0.72) 0%, rgba(20,20,24,0.55) 50%, rgba(20,20,24,0.82) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <p className="fade-in font-sans text-[10px] tracking-[0.4em] uppercase text-beige mb-8 md:mb-10">
          Dubai · Abu Dhabi · UAE
        </p>

        {/* Headline */}
        <h1 className="fade-in font-serif text-4xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-6 md:mb-8">
          Curated Chauffeur &amp; Experiences
          <span className="block font-serif italic font-light text-3xl md:text-5xl lg:text-6xl mt-2 text-beige">
            UAE
          </span>
        </h1>

        {/* Divider */}
        <div className="fade-in-delay flex items-center justify-center gap-4 mb-8 md:mb-10">
          <div className="h-px w-12 bg-border" />
          <div className="w-1 h-1 rounded-full bg-accent" />
          <div className="h-px w-12 bg-border" />
        </div>

        {/* Subheadline */}
        <p className="fade-in-delay font-sans text-sm md:text-base font-light tracking-wide text-foreground/75 max-w-xl mx-auto leading-relaxed mb-10 md:mb-14">
          Seamless airport arrivals, private mobility, and bespoke leisure arrangements.
        </p>

        {/* CTA Buttons */}
        <div className="fade-in-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToBooking}
            className="w-full sm:w-auto px-8 py-3.5 font-sans text-xs tracking-[0.25em] uppercase bg-foreground text-background hover:bg-accent hover:text-background transition-colors duration-300"
          >
            Plan Your Arrival
          </button>
          <button
            onClick={scrollToContact}
            className="w-full sm:w-auto px-8 py-3.5 font-sans text-xs tracking-[0.25em] uppercase border border-foreground/40 text-foreground hover:border-foreground/80 transition-colors duration-300"
          >
            Enquire Now
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-10 bg-foreground/50" />
      </div>
    </section>
  );
}
