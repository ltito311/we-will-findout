export default function Footer() {
  return (
    <footer className="bg-wood-900 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <p className="font-display text-2xl font-semibold text-cream-50">
          <span className="italic text-olive-400">Savanna</span> Café
        </p>
        <p className="text-sm tracking-[0.3em] text-gold-400">
          EAT | MEET | CONNECT
        </p>

        <div className="flex gap-4">
          {/* TODO: swap in the café's real Instagram / Facebook page URLs */}
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Savanna Café on Instagram"
            className="rounded-full border border-wood-700 p-2.5 text-cream-200 transition hover:border-cream-200"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="18" height="18" x="3" y="3" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <line x1="17.2" x2="17.2" y1="6.8" y2="6.8" strokeWidth="2.6" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Savanna Café on Facebook"
            className="rounded-full border border-wood-700 p-2.5 text-cream-200 transition hover:border-cream-200"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.2-1.5 1.5-1.5h1.4V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.6v3H11v7Z" />
            </svg>
          </a>
        </div>

        <p className="text-xs text-cream-200/50">
          © {new Date().getFullYear()} Savanna Café · 10 Lewis Street,
          Savanna-la-Mar, Westmoreland
        </p>
      </div>
    </footer>
  );
}
