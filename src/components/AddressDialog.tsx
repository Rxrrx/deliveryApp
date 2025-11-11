"use client";
import { useEffect, useState } from "react";
import { Address, addAddress, readAddresses, setSelectedAddressId } from "@/lib/addr";

type PickerProps = {
  open: boolean;
  onClose: () => void;
  onSelected: (addr: Address) => void;
};

export function AddressPickerModal({ open, onClose, onSelected }: PickerProps) {
  const [list, setList] = useState<Address[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!open) return;
    const load = () => setList(readAddresses());
    load();
    const h = () => load();
    window.addEventListener("addresses:change", h as EventListener);
    return () => window.removeEventListener("addresses:change", h as EventListener);
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center">
      <div className="bg-white rounded-t-2xl w-[390px] max-w-full p-4 space-y-3 shadow-2xl max-h-[78%]">
        <div className="h-1 w-12 rounded bg-zinc-200 mx-auto" />
        <h3 className="text-sm font-medium text-zinc-800">Selecciona una dirección</h3>

        {list.length === 0 && !creating ? (
          <div className="text-sm text-zinc-600">
            Aún no tienes direcciones guardadas.
            <div className="mt-3">
              <button className="btn btn-primary w-full" onClick={() => setCreating(true)}>Agregar dirección</button>
            </div>
          </div>
        ) : creating ? (
          <AddressForm onSaved={(a) => { setCreating(false); setSelected(a.id); }} onCancel={() => setCreating(false)} />
        ) : (
          <>
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {list.map((a) => (
                <li key={a.id} className={`card p-3 flex items-center justify-between ${selected === a.id ? 'ring-2 ring-[var(--ring)]' : ''}`}>
                  <div>
                    <div className="text-sm font-medium">{a.label}</div>
                    <div className="text-xs text-zinc-600">{a.address}{a.extra ? ` · ${a.extra}` : ''}</div>
                  </div>
                  <input type="radio" name="addr" checked={selected === a.id} onChange={() => setSelected(a.id)} />
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <button className="flex-1 btn-ghost" onClick={() => setCreating(true)}>Agregar nueva</button>
              <button
                className="flex-1 btn btn-primary"
                onClick={() => {
                  const addr = list.find((x) => x.id === selected) || list[0];
                  if (!addr) return;
                  setSelectedAddressId(addr.id);
                  onSelected(addr);
                  onClose();
                }}
                disabled={list.length === 0}
              >
                Usar dirección
              </button>
            </div>
          </>
        )}
        {!creating && (
          <button onClick={onClose} className="w-full text-sm text-zinc-600 py-2">Cancelar</button>
        )}
      </div>
    </div>
  );
}

type FormProps = {
  onSaved: (addr: Address) => void;
  onCancel: () => void;
};

export function AddressForm({ onSaved, onCancel }: FormProps) {
  const [label, setLabel] = useState("Casa");
  const [address, setAddress] = useState("");
  const [extra, setExtra] = useState("");
  const [loc, setLoc] = useState<{lat?: number; lng?: number}>({});
  const [err, setErr] = useState("");
  const [hint, setHint] = useState<string>("");

  function useCurrent() {
    if (!navigator.geolocation) { setErr("Geolocalización no disponible"); return; }
    navigator.geolocation.getCurrentPosition(
      (g) => {
        setLoc({ lat: g.coords.latitude, lng: g.coords.longitude });
        const short = `${g.coords.latitude.toFixed(5)}, ${g.coords.longitude.toFixed(5)}`;
        setHint(`Ubicación detectada (${short})`);
        if (!address) setAddress("Ubicación actual");
      },
      () => setErr("No se pudo obtener ubicación"),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!label.trim() || !address.trim()) { setErr("Completa etiqueta y dirección"); return; }
    const created = addAddress({ label: label.trim(), address: address.trim(), extra: extra.trim() || undefined, lat: loc.lat, lng: loc.lng });
    setSelectedAddressId(created.id);
    try { window.dispatchEvent(new CustomEvent("toast", { detail: { message: "Dirección guardada" } })); } catch {}
    onSaved(created);
  }

  return (
    <form onSubmit={save} className="space-y-3 text-sm">
      <div className="space-y-2">
        <label className="text-[11px] text-zinc-600">Etiqueta</label>
        <input type="text" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Casa, Trabajo, etc." />
      </div>
      <div className="space-y-2">
        <label className="text-[11px] text-zinc-600">Dirección</label>
        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Calle 123, Comuna" />
        {hint && <div className="text-[11px] text-zinc-500">{hint}</div>}
      </div>
      <div className="space-y-2">
        <label className="text-[11px] text-zinc-600">Indicaciones (opcional)</label>
        <input type="text" value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="Depto, portón, etc." />
      </div>
      {err && <div className="text-sm text-red-600">{err}</div>}
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={useCurrent} className="btn btn-secondary">Usar ubicación actual</button>
        <button className="btn btn-primary">Guardar</button>
      </div>
      <button type="button" onClick={onCancel} className="w-full text-sm text-zinc-600 py-2">Cancelar</button>
    </form>
  );
}
