export type Address = {
  id: string;
  label: string; // Casa, Trabajo
  address: string; // línea principal
  extra?: string; // depto, indicaciones
  lat?: number;
  lng?: number;
};

const KEY = "addresses";
const SELECTED_KEY = "selectedAddressId";

export function readAddresses(): Address[] {
  try {
    const raw = localStorage.getItem(KEY);
    const list: any[] = raw ? JSON.parse(raw) : [];
    return list
      .map((a) => ({
        id: String(a?.id ?? ""),
        label: String(a?.label ?? ""),
        address: String(a?.address ?? ""),
        extra: a?.extra ? String(a.extra) : undefined,
        lat: typeof a?.lat === "number" ? a.lat : undefined,
        lng: typeof a?.lng === "number" ? a.lng : undefined,
      }))
      .filter((a) => a.id && a.label && a.address);
  } catch {
    return [];
  }
}

export function writeAddresses(list: Address[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
  try { window.dispatchEvent(new CustomEvent("addresses:change")); } catch {}
}

export function addAddress(a: Omit<Address, "id">): Address {
  const addr: Address = { ...a, id: `a-${Date.now()}` };
  const current = readAddresses();
  const next = [addr, ...current];
  writeAddresses(next);
  return addr;
}

export function deleteAddress(id: string) {
  const next = readAddresses().filter((a) => a.id !== id);
  writeAddresses(next);
  const selected = getSelectedAddressId();
  if (selected === id) setSelectedAddressId(next[0]?.id);
}

export function getSelectedAddressId(): string | null {
  return localStorage.getItem(SELECTED_KEY);
}
export function setSelectedAddressId(id?: string) {
  if (!id) localStorage.removeItem(SELECTED_KEY);
  else localStorage.setItem(SELECTED_KEY, id);
}
export function getSelectedAddress(): Address | null {
  const id = getSelectedAddressId();
  if (!id) return null;
  return readAddresses().find((a) => a.id === id) || null;
}

