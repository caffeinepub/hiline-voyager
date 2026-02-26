const experiencePoints = [
  'Discreet coordination',
  'Professional chauffeurs',
  'Priority response',
  'Flexible scheduling',
  'Seamless planning',
];

export default function Experience() {
  return (
    <section className="py-24 md:py-32 bg-card">
      <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
        {/* Section Header */}
        <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-beige mb-4">
          How We Work
        </p>
        <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">
          The Experience
        </h2>
        <div className="flex items-center justify-center gap-4 mb-14 md:mb-18">
          <div className="h-px w-16 bg-border" />
          <div className="w-1 h-1 rounded-full bg-accent" />
          <div className="h-px w-16 bg-border" />
        </div>

        {/* Bullet Points */}
        <ul className="space-y-6">
          {experiencePoints.map((point) => (
            <li
              key={point}
              className="flex items-center justify-center gap-5"
            >
              <span className="w-5 h-px bg-accent flex-shrink-0" aria-hidden="true" />
              <span className="font-serif text-lg md:text-xl text-foreground tracking-wide">
                {point}
              </span>
              <span className="w-5 h-px bg-accent flex-shrink-0" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
