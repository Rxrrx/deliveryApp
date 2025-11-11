"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TabBar() {
  const pathname = usePathname();
  const tab = (href: string) => (pathname === href ? "text-black" : "text-zinc-500");
  return (
    <nav className="grid grid-cols-3 gap-1 px-2 py-2 text-xs">
      <Link href="/" className={`flex flex-col items-center gap-1 py-1 rounded-md hover:bg-zinc-50 ${tab("/")}`}>
        <span>🏠</span>
        <span>Inicio</span>
      </Link>
      <Link href="/story" className={`flex flex-col items-center gap-1 py-1 rounded-md hover:bg-zinc-50 ${tab("/story")}`}>
        <span>📖</span>
        <span>Historia</span>
      </Link>
      <Link href="/profile" className={`flex flex-col items-center gap-1 py-1 rounded-md hover:bg-zinc-50 ${tab("/profile")}`}>
        <span>👤</span>
        <span>Perfil</span>
      </Link>
    </nav>
  );
}

