"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { readCart } from "@/lib/cart";

export default function CartBadge() {
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(false);
  useEffect(() => {
    const load = () => {
      try {
        const s = localStorage.getItem("session");
        if (!s) { setCount(0); return; }
        const items = readCart();
        setCount(items.reduce((a, i) => a + Number(i.qty || 0), 0));
      } catch {}
    };
    load();
    const h = () => load();
    window.addEventListener("storage", h);
    const onAdd = () => { load(); setBump(true); setTimeout(() => setBump(false), 350); };
    window.addEventListener("cart:add", onAdd);
    const id = setInterval(load, 500);
    return () => {
      window.removeEventListener("storage", h);
      window.removeEventListener("cart:add", onAdd);
      clearInterval(id);
    };
  }, []);

  return (
    <Link href="/cart" aria-label="Carrito" className="relative inline-flex items-center gap-2 text-sm text-zinc-600">
      <svg className={`w-5 h-5 ${bump ? "animate-bump" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-2 -top-2 min-w-5 h-5 text-xs bg-[var(--brand)] text-white rounded-full flex items-center justify-center px-1">
          {count}
        </span>
      )}
    </Link>
  );
}

