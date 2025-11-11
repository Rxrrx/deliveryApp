"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Item = { id: string; qty: number };

function useCart() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const add = params.get("add");
    const raw = localStorage.getItem("cart");
    const current: Item[] = raw ? JSON.parse(raw) : [];
    let next = current;
    if (add) {
      const found = current.find((i) => i.id === add);
      next = found
        ? current.map((i) => (i.id === add ? { ...i, qty: i.qty + 1 } : i))
        : [...current, { id: add, qty: 1 }];
      localStorage.setItem("cart", JSON.stringify(next));
      // cleanup query param effect
      const url = new URL(window.location.href);
      url.searchParams.delete("add");
      window.history.replaceState({}, "", url.toString());
    }
    setItems(next);
  }, []);

  function inc(id: string) {
    setItems((prev) => {
      const next = prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      localStorage.setItem("cart", JSON.stringify(next));
      return next;
    });
  }
  function dec(id: string) {
    setItems((prev) => {
      const next = prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0);
      localStorage.setItem("cart", JSON.stringify(next));
      return next;
    });
  }
  function clear() {
    localStorage.removeItem("cart");
    setItems([]);
  }

  const total = useMemo(() => items.reduce((acc, i) => acc + i.qty * 4990, 0), [items]);

  return { items, inc, dec, clear, total };
}

export default function Orders() {
  const { items, inc, dec, clear, total } = useCart();
  const router = useRouter();

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        {items.length === 0 ? (
          <div className="text-center text-zinc-500 text-sm py-16">
            Tu carrito está vacío. <Link href="/" className="underline">Explorar</Link>
          </div>
        ) : (
          <ul className="space-y-2">
            {items.map((i) => (
              <li key={i.id} className="border border-zinc-200 rounded-xl p-3 flex items-center justify-between">
                <div className="text-sm">Producto {i.id.toUpperCase()}</div>
                <div className="flex items-center gap-2">
                  <button onClick={() => dec(i.id)} className="w-7 h-7 rounded-full border">-</button>
                  <span className="min-w-5 text-center text-sm">{i.qty}</span>
                  <button onClick={() => inc(i.id)} className="w-7 h-7 rounded-full border">+</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="border-t border-zinc-200 p-4 space-y-2 bg-white">
        <div className="flex items-center justify-between text-sm">
          <span>Total</span>
          <span className="font-semibold">${" "}{total.toLocaleString("es-CL", { style: "currency", currency: "CLP" })}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={clear} className="flex-1 bg-zinc-100 text-zinc-700 rounded-lg py-2">Vaciar</button>
          <button
            onClick={() => {
              if (items.length === 0) return;
              const active = items[0].id; // demo: primer restaurante
              localStorage.setItem("activeOrderId", active);
              router.push(`/orders/${active}`);
            }}
            className="flex-1 bg-black text-white rounded-lg py-2"
          >
            Pagar
          </button>
        </div>
      </div>
    </div>
  );
}
