"use client";
import { useEffect, useState } from "react";

export default function HeaderUser() {
  const [name, setName] = useState<string | null>(null);
  useEffect(() => {
    try {
      const u = localStorage.getItem("session");
      if (u) setName(JSON.parse(u).name || null);
    } catch {}
  }, []);
  return <span className="text-xs text-zinc-500">{name ? `Hola, ${name}` : "v0.1"}</span>;
}
