export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'hiline-voyager'
  );

  return (
    <footer className="bg-card border-t border-border py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-serif text-base tracking-widest text-foreground">HILINE</span>
          <span className="font-sans text-[9px] tracking-[0.35em] text-beige uppercase">VOYAGER</span>
        </div>

        <p className="font-sans text-xs text-muted-foreground text-center">
          © {year} Hiline Voyager. All rights reserved.
        </p>

        <p className="font-sans text-xs text-muted-foreground text-center">
          Built with{' '}
          <span className="text-red-400" aria-label="love">♥</span>{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors duration-300 underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
