import { useState } from "react";
import menu from "../data/menu.json";
import { useCart } from "../lib/cart";
import { formatPrice, type Menu } from "../lib/types";
import { buildOrderMessage, whatsappChatUrl } from "../lib/whatsapp";

const MENU = menu as Menu;

export default function CartDrawer() {
  const cart = useCart();
  const [pickup, setPickup] = useState("");
  const [name, setName] = useState("");

  const orderUrl = whatsappChatUrl(
    buildOrderMessage({
      lines: cart.lines,
      total: cart.total,
      currency: MENU.currency,
      pickup,
      name,
    }),
  );

  return (
    <>
      {cart.isOpen && (
        <button
          type="button"
          aria-label="Close basket"
          onClick={() => cart.setOpen(false)}
          className="fixed inset-0 z-40 bg-wood-950/40 backdrop-blur-sm"
        />
      )}

      <aside
        aria-label="Order basket"
        aria-hidden={!cart.isOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-cream-50 shadow-2xl transition-transform duration-300 ${
          cart.isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-cream-200 px-5 py-4">
          <h2 className="font-display text-xl font-semibold text-wood-900">
            Your order
          </h2>
          <button
            type="button"
            onClick={() => cart.setOpen(false)}
            aria-label="Close basket"
            className="rounded-full p-2 text-wood-600 transition hover:bg-cream-100"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.lines.length === 0 ? (
            <p className="mt-8 text-center text-sm text-wood-500">
              Nothing here yet — add a shake to get started.
            </p>
          ) : (
            <ul className="space-y-3">
              {cart.lines.map(({ item, qty }) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-cream-200 bg-white/50 px-4 py-3"
                >
                  <div>
                    <p className="font-medium text-wood-900">{item.name}</p>
                    <p className="text-xs text-wood-500">
                      {formatPrice(item.price, MENU.currency)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => cart.decrement(item.id)}
                      aria-label={`Remove one ${item.name}`}
                      className="h-8 w-8 rounded-full border border-cream-300 font-semibold text-wood-700 transition hover:bg-cream-100"
                    >
                      −
                    </button>
                    <span className="w-5 text-center font-semibold text-wood-900">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => cart.increment(item.id)}
                      aria-label={`Add one ${item.name}`}
                      className="h-8 w-8 rounded-full border border-cream-300 font-semibold text-wood-700 transition hover:bg-cream-100"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.lines.length > 0 && (
          <div className="border-t border-cream-200 px-5 py-4">
            {cart.total != null ? (
              <p className="mb-3 flex justify-between font-semibold text-wood-900">
                <span>Total</span>
                <span>{formatPrice(cart.total, MENU.currency)}</span>
              </p>
            ) : (
              <p className="mb-3 text-xs text-wood-500">
                Prices are confirmed at the counter — the café will reply with
                your total on WhatsApp.
              </p>
            )}

            <div className="mb-3 grid grid-cols-2 gap-2">
              <label className="text-xs font-medium text-wood-600">
                Pickup time
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="e.g. 3:30 PM"
                  className="mt-1 w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm text-wood-900 outline-none focus:border-olive-500"
                />
              </label>
              <label className="text-xs font-medium text-wood-600">
                Your name
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="mt-1 w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm text-wood-900 outline-none focus:border-olive-500"
                />
              </label>
            </div>

            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-full bg-olive-600 py-3 text-center font-semibold text-cream-50 transition hover:bg-olive-700"
            >
              Order on WhatsApp
            </a>
            <button
              type="button"
              onClick={cart.clear}
              className="mt-2 w-full py-1 text-center text-xs text-wood-500 transition hover:text-wood-700"
            >
              Clear order
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
