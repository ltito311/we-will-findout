import type { CartLine } from "./cart";

export const WHATSAPP_NUMBER = "18763778962";
export const WHATSAPP_DISPLAY = "876-377-8962";

export function whatsappChatUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export interface OrderDetails {
  lines: CartLine[];
  total: number | null;
  currency: string;
  pickup: string;
  name: string;
}

/**
 * NEW ORDER
 * 2x Blueberry Shake — 1,200
 * Total: 2,400
 * Pickup: [time]
 * Name: [name]
 *
 * Prices are only included once menu.json carries confirmed prices —
 * until then lines are listed without amounts.
 */
export function buildOrderMessage(order: OrderDetails): string {
  const rows = order.lines.map((l) => {
    const price =
      l.item.price != null
        ? ` — ${(l.item.price * l.qty).toLocaleString("en-JM")}`
        : "";
    return `${l.qty}x ${l.item.name}${price}`;
  });
  const parts = ["NEW ORDER", ...rows];
  if (order.total != null) {
    parts.push(`Total: ${order.total.toLocaleString("en-JM")}`);
  }
  parts.push(`Pickup: ${order.pickup || "ASAP"}`);
  parts.push(`Name: ${order.name || "-"}`);
  return parts.join("\n");
}
