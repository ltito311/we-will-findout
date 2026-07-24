import { useEffect, useState } from "react";
import { openStatus } from "../lib/hours";
import { whatsappChatUrl, WHATSAPP_DISPLAY } from "../lib/whatsapp";

export default function Hero() {
  const [status, setStatus] = useState(() => openStatus());

  // Keep the open/closed pill honest for long-lived tabs.
  useEffect(() => {
    const id = setInterval(() => setStatus(openStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft brand-colour washes, no imagery — warm editorial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-olive-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-gold-400/20 blur-3xl"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
        <p className="fade-up mb-6 flex items-center gap-2 rounded-full border border-cream-200 bg-cream-100/70 px-4 py-1.5 text-sm text-wood-600">
          <span
            className={`h-2 w-2 rounded-full ${status.open ? "bg-leaf-500" : "bg-gold-500"}`}
          />
          {status.label}
        </p>

        <h1 className="fade-up font-display text-5xl font-semibold leading-tight text-wood-900 sm:text-7xl">
          <span className="italic text-olive-600">Savanna</span> Café
        </h1>

        <p
          className="fade-up mt-4 font-display text-lg tracking-[0.35em] text-gold-600 sm:text-xl"
          style={{ animationDelay: "120ms" }}
        >
          EAT&ensp;|&ensp;MEET&ensp;|&ensp;CONNECT
        </p>

        <p
          className="fade-up mt-6 max-w-xl text-base leading-relaxed text-wood-600 sm:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          Signature milkshakes, good food and a warm corner to catch up — right
          on Lewis Street, Savanna-la-Mar.
        </p>

        <div
          className="fade-up mt-10 flex flex-col items-center gap-3 sm:flex-row"
          style={{ animationDelay: "280ms" }}
        >
          <a
            href={whatsappChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-olive-600 px-6 py-3 font-medium text-cream-50 shadow-lg shadow-olive-600/25 transition hover:bg-olive-700"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5v-.5c0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3a3 3 0 0 0-1 2.2c0 1.3 1 2.6 1.1 2.8.1.2 1.9 3 4.7 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z" />
            </svg>
            Order on WhatsApp
          </a>
          <a
            href="#shakes"
            className="rounded-full border border-wood-800/20 px-6 py-3 font-medium text-wood-800 transition hover:border-wood-800/40 hover:bg-cream-100"
          >
            See the shakes ↓
          </a>
        </div>

        <p
          className="fade-up mt-8 text-sm text-wood-500"
          style={{ animationDelay: "360ms" }}
        >
          10 Lewis Street, Savanna-la-Mar · {WHATSAPP_DISPLAY} · ★ 4.2 on
          Google (140 reviews)
        </p>
      </div>
    </section>
  );
}
