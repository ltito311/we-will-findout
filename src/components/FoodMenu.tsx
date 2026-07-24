import { useMemo, useState } from "react";
import menu from "../data/menu.json";
import { canOrder, formatPrice, type Menu } from "../lib/types";
import { useCart } from "../lib/cart";

const MENU = menu as Menu;

export default function FoodMenu() {
  const cart = useCart();
  const categories = useMemo(
    () => [...new Set(MENU.food.map((f) => f.category))],
    [],
  );
  const [active, setActive] = useState(categories[0]);
  const items = MENU.food.filter((f) => f.category === active);
  const hasPlaceholders = MENU.food.some((f) => f.placeholder);

  return (
    <section id="menu" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="font-display text-sm uppercase tracking-[0.3em] text-olive-600">
          From the kitchen
        </p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-wood-900 sm:text-5xl">
          Food Menu
        </h2>
        {hasPlaceholders && (
          <p className="mt-3 max-w-xl text-sm text-wood-500">
            The kitchen menu below is a sample layout — items and prices are
            being confirmed with the café and will go live here.
          </p>
        )}

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={c === active}
              onClick={() => setActive(c)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                c === active
                  ? "bg-wood-800 text-cream-50"
                  : "bg-cream-100 text-wood-600 hover:bg-cream-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-6 divide-y divide-cream-200 rounded-3xl border border-cream-200 bg-white/40">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p className="flex flex-wrap items-center gap-2 font-medium text-wood-900">
                  {item.name}
                  {item.placeholder && (
                    <span className="rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold-600">
                      Sample
                    </span>
                  )}
                  {!item.available && (
                    <span className="rounded-full bg-wood-800/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-wood-500">
                      Sold out
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-sm text-wood-500">{item.description}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <span className="text-sm font-medium text-wood-700">
                  {formatPrice(item.price, MENU.currency)}
                </span>
                <button
                  type="button"
                  disabled={!canOrder(item)}
                  onClick={() => cart.add(item.id)}
                  className="rounded-full bg-olive-600 px-4 py-1.5 text-xs font-semibold text-cream-50 transition hover:bg-olive-700 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Add
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
