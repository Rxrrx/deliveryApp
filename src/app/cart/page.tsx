"use client";
import { readCart, setQty, totalAmount, clearCart } from "@/lib/cart";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AddressPickerModal } from "@/components/AddressDialog";
import { readAddresses } from "@/lib/addr";

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState(readCart());
  const [askAddress, setAskAddress] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setItems(readCart()), 400);
    return () => clearInterval(id);
  }, []);

  const total = useMemo(() => totalAmount(items), [items]);

  function inc(key: string) { setItems(setQty(key, (items.find(i=>i.key===key)?.qty||0)+1)); }
  function dec(key: string) { setItems(setQty(key, (items.find(i=>i.key===key)?.qty||0)-1)); }

  function pay() {
    if (items.length === 0) return;
    const addrs = readAddresses();
    if (addrs.length === 0) { setAskAddress(true); return; }
    setAskAddress(true);
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 space-y-3 flex-1 overflow-y-auto">
        {items.length === 0 ? (
          <div className="text-center text-zinc-500 text-sm py-16">
            Carrito vacío. <Link href="/" className="underline">Explorar restaurantes</Link>
          </div>
        ) : (
          <ul className="space-y-2">
            {items.map((i) => (
              <li key={i.key} className="card p-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{i.name}</div>
                  <div className="text-xs text-zinc-500">{Number(i.price ?? 0).toLocaleString("es-CL", { style: "currency", currency: "CLP" })}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => dec(i.key)} className="w-7 h-7 rounded-full border">-</button>
                  <span className="min-w-5 text-center text-sm">{i.qty}</span>
                  <button onClick={() => inc(i.key)} className="w-7 h-7 rounded-full border">+</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="border-t border-zinc-200 p-4 space-y-2 bg-white sticky bottom-16 z-[1]">
        <div className="flex items-center justify-between text-sm">
          <span>Total</span>
          <span className="font-semibold">{Number(total || 0).toLocaleString("es-CL", { style: "currency", currency: "CLP" })}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { clearCart(); setItems([]);} } className="flex-1 btn-ghost">Vaciar</button>
          <button onClick={pay} className="flex-1 btn-primary">Pagar</button>
        </div>
      </div>
      <AddressPickerModal
        open={askAddress}
        onClose={() => setAskAddress(false)}
        onSelected={(addr) => {
          const rId = items[0]?.rId;
          if (!rId) return;
          const orderId = `${rId}-${Date.now()}`;
          const rec = { id: orderId, rId, total, items, ts: Date.now(), status: "confirmado", addr };
          const raw = localStorage.getItem("ordersHistory");
          const history = raw ? JSON.parse(raw) : [];
          localStorage.setItem("ordersHistory", JSON.stringify([rec, ...history]));
          localStorage.setItem("activeOrderId", rId);
          try { localStorage.setItem(`orderStatus:${rId}`, "0"); } catch {}
          clearCart();
          try { if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("toast", { detail: { message: `En camino a ${addr.label}` } })); } catch {}
          router.push(`/orders/${rId}`);
        }}
      />
    </div>
  );
}
