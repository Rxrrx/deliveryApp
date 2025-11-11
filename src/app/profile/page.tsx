"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Address, readAddresses, deleteAddress, setSelectedAddressId, getSelectedAddressId } from "@/lib/addr";
import { AddressForm } from "@/components/AddressDialog";

export default function Profile() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [adding, setAdding] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const u = localStorage.getItem("session");
    if (!u) router.replace("/login");
    setName(localStorage.getItem("name") || "");
    const raw = localStorage.getItem("ordersHistory");
    setHistory(raw ? JSON.parse(raw) : []);
    setAddresses(readAddresses());
    setSelectedId(getSelectedAddressId());
  }, []);

  function save() {
    localStorage.setItem("name", name);
    try { window.dispatchEvent(new CustomEvent("toast", { detail: { message: "Perfil guardado" } })); } catch {}
  }

  function logout() {
    localStorage.removeItem("session");
    router.replace("/login");
  }

  function requestGeo() {
    if (!navigator.geolocation) return alert("Geolocalización no disponible");
    navigator.geolocation.getCurrentPosition(
      () => alert("Permiso otorgado"),
      () => alert("No se pudo obtener ubicación")
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="space-y-2">
        <label className="text-sm text-zinc-600">Nombre</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-zinc-300 px-4 py-2 text-sm" />
      </div>

      <div className="flex gap-2">
        <button onClick={save} className="flex-1 bg-black text-white rounded-lg py-2">Guardar</button>
        <button onClick={requestGeo} className="flex-1 bg-zinc-100 rounded-lg py-2">Permisos GPS</button>
      </div>

      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium">Direcciones</h2>
          <button onClick={() => setAdding(true)} className="btn btn-secondary text-xs">Agregar dirección</button>
        </div>
        {addresses.length === 0 ? (
          <div className="text-sm text-zinc-500">Aún no tienes direcciones.</div>
        ) : (
          <ul className="space-y-2">
            {addresses.map((a) => (
              <li key={a.id} className="card p-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{a.label}{selectedId === a.id ? ' · Predeterminada' : ''}</div>
                  <div className="text-xs text-zinc-600">{a.address}{a.extra ? ` · ${a.extra}` : ''}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => { setSelectedAddressId(a.id); setSelectedId(a.id); }} className="btn btn-ghost text-xs">Usar</button>
                  <button onClick={() => { deleteAddress(a.id); setAddresses(readAddresses()); if (selectedId===a.id) setSelectedId(getSelectedAddressId()); }} className="text-xs text-red-600">Eliminar</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {adding && (
          <div className="fixed inset-0 z-50 bg-black/30 flex items-end">
            <div className="bg-white rounded-t-2xl w-full p-4">
              <div className="h-1 w-12 rounded bg-zinc-200 mx-auto mb-2" />
              <h3 className="text-base font-medium mb-3">Agregar dirección</h3>
              <AddressForm onSaved={() => { setAdding(false); setAddresses(readAddresses()); setSelectedId(getSelectedAddressId()); }} onCancel={() => setAdding(false)} />
            </div>
          </div>
        )}
      </section>

      <button onClick={logout} className="w-full bg-red-50 text-red-600 rounded-lg py-2">Cerrar sesión</button>

      <section className="space-y-3">
        <h2 className="text-sm font-medium">Historial de pedidos</h2>
        {history.length === 0 ? (
          <div className="text-sm text-zinc-500">Sin pedidos aún.</div>
        ) : (
          <ul className="space-y-2">
            {history.map((o) => (
              <li key={o.id} className="card p-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{new Date(o.ts).toLocaleString()}</div>
                  <div className="text-xs text-zinc-500">Items: {o.items.length}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm font-semibold">{o.total.toLocaleString("es-CL", { style: "currency", currency: "CLP" })}</div>
                  <Link href={`/orders/${o.rId}`} className="btn btn-secondary text-xs">Ver</Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
