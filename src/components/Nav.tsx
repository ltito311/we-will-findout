import { useCart } from "../lib/cart";

const LINKS = [
  { href: "#shakes", label: "Shakes" },
  { href: "#menu", label: "Menu" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const cart = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200 bg-cream-50/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-baseline gap-1.5">
          <span className="font-display text-2xl font-semibold italic text-olive-600">
            Savanna
          </span>
          <span className="font-display text-2xl font-semibold text-wood-700">
            Café
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-wood-600 transition hover:bg-cream-100 hover:text-wood-900"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => cart.setOpen(true)}
            className="relative ml-1 flex items-center gap-2 rounded-full bg-wood-800 px-4 py-2 text-sm font-medium text-cream-50 transition hover:bg-wood-700"
            aria-label={`Open order basket, ${cart.count} items`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="hidden sm:inline">Order</span>
            {cart.count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-leaf-500 px-1 text-xs font-bold text-wood-900">
                {cart.count}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
