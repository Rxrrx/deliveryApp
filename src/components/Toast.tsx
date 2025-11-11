"use client";
import { useEffect, useRef, useState } from "react";

type Toast = { id: number; message: string };

export default function ToastHost() {
  const [queue, setQueue] = useState<Toast[]>([]);
  const last = useRef<{msg:string; at:number}|null>(null);

  useEffect(() => {
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent).detail as { message?: string };
      if (!detail?.message) return;
      const now = Date.now();
      if (last.current && last.current.msg === detail.message && now - last.current.at < 800) return; // dedupe burst
      last.current = { msg: detail.message, at: now };
      const id = now + Math.random();
      setQueue((q) => [...q, { id, message: detail.message! }]);
      setTimeout(() => setQueue((q) => q.filter((t) => t.id !== id)), 2200);
    };
    window.addEventListener("toast", onToast as EventListener);
    return () => window.removeEventListener("toast", onToast as EventListener);
  }, []);

  return (
    <div className="pointer-events-none absolute bottom-20 inset-x-0 flex flex-col items-center gap-2 z-50">
      {queue.map((t) => (
        <div
          key={t.id}
          className="px-3 py-2 rounded-full bg-black/80 text-white text-xs shadow-lg animate-fade-in-up"
          role="status"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
