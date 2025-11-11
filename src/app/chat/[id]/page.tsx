"use client";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

type Role = "restaurante" | "repartidor" | "cliente";
type Msg = { role: Role; text: string; ts: number };

export default function ChatPage() {
  const { id } = useParams<{ id: string }>();
  const [tab, setTab] = useState<Role>("restaurante");
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const wrap = useRef<HTMLDivElement>(null);

  // Clave por interlocutor: conversaciones separadas
  const storageKey = useMemo(() => `chat:${id}:${tab}`, [id, tab]);

  useEffect(() => {
    const raw = localStorage.getItem(storageKey);
    setMsgs(raw ? JSON.parse(raw) : []);
  }, [storageKey]);

  // Escucha actualizaciones externas (p.ej., estado del pedido generando mensajes automáticos)
  useEffect(() => {
    const reload = () => {
      const raw = localStorage.getItem(storageKey);
      setMsgs(raw ? JSON.parse(raw) : []);
    };
    window.addEventListener("storage", reload as EventListener);
    window.addEventListener("chat:update", reload as EventListener);
    return () => {
      window.removeEventListener("storage", reload as EventListener);
      window.removeEventListener("chat:update", reload as EventListener);
    };
  }, [storageKey]);

  useEffect(() => {
    wrap.current?.scrollTo({ top: wrap.current.scrollHeight, behavior: "smooth" });
  }, [msgs, tab]);

  function save(next: Msg[]) {
    localStorage.setItem(storageKey, JSON.stringify(next));
  }

  function send() {
    if (!text.trim()) return;
    const mine: Msg = { role: "cliente", text, ts: Date.now() };
    const next = [...msgs, mine];
    setMsgs(next);
    save(next);
    setText("");
    // respuesta simulada del interlocutor seleccionado
    setTimeout(() => {
      const reply: Msg = {
        role: tab,
        text: tab === "restaurante" ? "¡Recibido! Estamos preparando tu pedido." : "Voy en camino, llego pronto.",
        ts: Date.now(),
      };
      const after = [...next, reply];
      setMsgs(after);
      save(after);
    }, 900);
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex gap-2 p-3 border-b">
        <button onClick={() => { setTab("restaurante"); setText(""); }} className={`px-3 py-1 rounded-full text-sm ${tab === "restaurante" ? "bg-black text-white" : "bg-zinc-100"}`}>Restaurante</button>
        <button onClick={() => { setTab("repartidor"); setText(""); }} className={`px-3 py-1 rounded-full text-sm ${tab === "repartidor" ? "bg-black text-white" : "bg-zinc-100"}`}>Repartidor</button>
      </div>
      <div ref={wrap} className="flex-1 overflow-y-auto p-3 space-y-2 pb-24">
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.role === "cliente" ? "bg-black text-white ml-auto" : "bg-zinc-100"}`}>
            {m.text}
          </div>
        ))}
      </div>
      <div className="p-3 flex gap-2 border-t bg-white sticky bottom-16 z-[1]">
        <input value={text} onChange={(e) => setText(e.target.value)} className="flex-1 rounded-xl border px-3" placeholder={`Mensaje a ${tab}`} />
        <button onClick={send} className="px-3 py-2 rounded-lg bg-black text-white">Enviar</button>
      </div>
    </div>
  );
}
