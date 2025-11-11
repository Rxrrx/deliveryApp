export type CartItem = {
  key: string; // rId:dishId
  rId: string;
  dishId: string;
  name: string;
  price: number; // cents
  qty: number;
};

const KEY = "cart";

export function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: any[] = raw ? JSON.parse(raw) : [];
    // Sanitize legacy/invalid entries to avoid runtime crashes
    const cleaned: CartItem[] = parsed
      .map((it) => {
        // Normalize potential legacy shapes
        const price = typeof it?.price === "number" ? it.price : Number(it?.priceCents ?? it?.value ?? 0);
        const qty = Number(it?.qty ?? 0);
        const key = it?.key ?? (it?.rId && it?.dishId ? `${it.rId}:${it.dishId}` : undefined);
        return {
          key,
          rId: String(it?.rId ?? ""),
          dishId: String(it?.dishId ?? ""),
          name: String(it?.name ?? ""),
          price: isFinite(price) ? price : 0,
          qty: isFinite(qty) ? Math.max(0, qty) : 0,
        } as CartItem;
      })
      .filter((it) => !!it.key && !!it.rId && !!it.dishId && it.qty > 0 && typeof it.price === "number");

    // If anything changed, persist the sanitized list
    if (parsed?.length !== cleaned.length) {
      try { localStorage.setItem(KEY, JSON.stringify(cleaned)); } catch {}
    }
    return cleaned;
  } catch {
    return [];
  }
}

export function writeCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  try {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("cart:change"));
    }
  } catch {}
}

export function addToCart(item: Omit<CartItem, "qty" | "key">, qty = 1) {
  const key = `${item.rId}:${item.dishId}`;
  const curr = readCart();
  const found = curr.find((c) => c.key === key);
  const next = found
    ? curr.map((c) => (c.key === key ? { ...c, qty: c.qty + qty } : c))
    : [...curr, { ...item, key, qty }];
  writeCart(next);
  try {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("cart:add", { detail: { key, name: item.name } }));
      window.dispatchEvent(new CustomEvent("toast", { detail: { message: `Agregado: ${item.name}` } }));
    }
  } catch {}
  return next;
}

export function setQty(key: string, qty: number) {
  const curr = readCart();
  const next = curr
    .map((c) => (c.key === key ? { ...c, qty } : c))
    .filter((c) => c.qty > 0);
  writeCart(next);
  try {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("cart:change"));
    }
  } catch {}
  return next;
}

export function clearCart() {
  writeCart([]);
  try {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("cart:clear"));
      window.dispatchEvent(new CustomEvent("cart:change"));
    }
  } catch {}
}

export function totalAmount(items = readCart()) {
  return items.reduce((acc, it) => acc + Number(it.price || 0) * Number(it.qty || 0), 0);
}
// backwards alias if ever used
export const totalCents = totalAmount;
