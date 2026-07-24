import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import menu from "../data/menu.json";
import { canOrder, formatPrice, type Menu, type Shake } from "../lib/types";
import { useCart } from "../lib/cart";

const MENU = menu as Menu;
const SHAKES = MENU.shakes;

// three.js only loads when this chunk is requested — after the section
// scrolls near the viewport and only if WebGL is available.
const ShakeCanvas = lazy(() => import("./ShakeCanvas"));

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Static image stand-in whenever 3D can't (or shouldn't yet) render. */
function ShakeImage({ shake }: { shake: Shake }) {
  return shake.image ? (
    <img
      src={shake.image}
      alt={shake.name}
      loading="lazy"
      className="h-full w-full rounded-3xl object-cover"
    />
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-cream-300 bg-cream-100">
      <span className="text-5xl" aria-hidden="true">
        🍌
      </span>
      <p className="text-sm text-wood-500">Photo coming soon</p>
    </div>
  );
}

export default function Shakes() {
  const cart = useCart();
  const [index, setIndex] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const webgl = useMemo(supportsWebGL, []);
  const shake = SHAKES[index];

  // Mount the canvas lazily once the section approaches the viewport.
  useEffect(() => {
    if (!webgl || !sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setCanvasReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [webgl]);

  const go = (delta: number) =>
    setIndex((i) => (i + delta + SHAKES.length) % SHAKES.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(dx < 0 ? 1 : -1);
    }
  };

  const fallback = (
    <div className="aspect-square w-full">
      <ShakeImage shake={shake} />
    </div>
  );

  return (
    <section ref={sectionRef} id="shakes" className="bg-wood-900 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-sm uppercase tracking-[0.3em] text-gold-400">
          The centrepiece
        </p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-cream-50 sm:text-5xl">
          Signature Shakes
        </h2>
        <p className="mt-3 max-w-lg text-cream-200/80">
          Swipe or tap a flavour to spin it up. Blended to order, topped
          properly.
        </p>

        {/* Flavour list — always rendered, orderable before any 3D mounts. */}
        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Shake flavours"
        >
          {SHAKES.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={`flex shrink-0 flex-col items-start rounded-2xl border px-4 py-2.5 text-left transition ${
                i === index
                  ? "border-gold-500 bg-wood-800 text-cream-50"
                  : "border-wood-700 bg-wood-800/40 text-cream-200/70 hover:border-wood-600 hover:text-cream-100"
              }`}
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                <span
                  className="h-3 w-3 rounded-full border border-cream-50/30"
                  style={{ backgroundColor: s.liquid }}
                  aria-hidden="true"
                />
                {s.name}
                {s.placeholder && (
                  <span className="rounded-full bg-gold-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold-400">
                    Coming soon
                  </span>
                )}
              </span>
              <span className="mt-0.5 text-xs opacity-70">
                {formatPrice(s.price, MENU.currency)}
              </span>
            </button>
          ))}
        </div>

        <div
          className="mt-8 grid items-center gap-8 lg:grid-cols-2"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Showcase: 3D when possible, photo otherwise. */}
          <div className="relative mx-auto w-full max-w-md">
            {webgl && canvasReady ? (
              <CanvasErrorBoundary fallback={fallback}>
                <Suspense fallback={fallback}>
                  <div className="aspect-square w-full">
                    <ShakeCanvas shake={shake} />
                  </div>
                </Suspense>
              </CanvasErrorBoundary>
            ) : (
              fallback
            )}

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous flavour"
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-cream-50/10 p-3 text-cream-50 backdrop-blur transition hover:bg-cream-50/25"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next flavour"
              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-cream-50/10 p-3 text-cream-50 backdrop-blur transition hover:bg-cream-50/25"
            >
              →
            </button>

            <div className="mt-4 flex justify-center gap-2">
              {SHAKES.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${s.name}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-gold-500" : "w-2 bg-cream-50/25"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Details for the current flavour */}
          <div className="text-center lg:text-left">
            <h3 className="font-display text-3xl font-semibold text-cream-50 sm:text-4xl">
              {shake.name}
            </h3>
            <p className="mt-3 text-cream-200/80">{shake.description}</p>
            <p className="mt-4 font-display text-xl text-gold-400">
              {formatPrice(shake.price, MENU.currency)}
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
              <span className="rounded-full border border-wood-700 px-3 py-1 text-xs text-cream-200/70">
                {shake.garnish.label}
              </span>
              <span className="rounded-full border border-wood-700 px-3 py-1 text-xs text-cream-200/70">
                Whipped cream
              </span>
              {shake.placeholder && (
                <span className="rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-1 text-xs text-gold-400">
                  Placeholder — confirming with the café
                </span>
              )}
            </div>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start sm:justify-center">
              <button
                type="button"
                disabled={!canOrder(shake)}
                onClick={() => {
                  cart.add(shake.id);
                  cart.setOpen(true);
                }}
                className="rounded-full bg-leaf-500 px-8 py-3 font-semibold text-wood-900 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {canOrder(shake) ? "Add to order" : "Not available yet"}
              </button>

              {/* Photo card so the real render is never hidden by the 3D cup */}
              {webgl && canvasReady && shake.image && (
                <a
                  href={shake.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-wood-700 p-2 pr-4 transition hover:border-wood-600"
                >
                  <img
                    src={shake.image}
                    alt={`${shake.name} photo`}
                    loading="lazy"
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <span className="text-sm text-cream-200/80">See the real thing</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
