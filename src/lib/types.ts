export interface Garnish {
  label: string;
  color: string;
  size: number;
}

export interface Shake {
  id: string;
  name: string;
  description: string;
  price: number | null;
  liquid: string;
  cream: string;
  straw: string;
  garnish: Garnish;
  image: string | null;
  available: boolean;
  placeholder: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number | null;
  category: string;
  available: boolean;
  placeholder: boolean;
}

export interface Menu {
  currency: string;
  shakes: Shake[];
  food: FoodItem[];
}

export type OrderableItem = Pick<
  Shake,
  "id" | "name" | "price" | "available" | "placeholder"
>;

export function formatPrice(price: number | null, currency: string): string {
  if (price == null) return "Price at counter";
  return `${currency} ${price.toLocaleString("en-JM")}`;
}

export function canOrder(item: OrderableItem): boolean {
  return item.available && !item.placeholder;
}
