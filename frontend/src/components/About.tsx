export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-card">
      <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
        <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-beige mb-4">
          Who We Are
        </p>
        <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">
          About
        </h2>
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px w-16 bg-border" />
          <div className="w-1 h-1 rounded-full bg-accent" />
          <div className="h-px w-16 bg-border" />
        </div>
        <p className="font-sans text-base md:text-lg font-light text-muted-foreground leading-loose max-w-xl mx-auto">
          Hiline Voyager coordinates private mobility and curated leisure services across the UAE,
          focused on seamless planning and discreet guest experiences.
        </p>
      </div>
    </section>
  );
}
