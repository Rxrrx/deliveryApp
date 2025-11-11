"use client";
import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  const pathname = usePathname();
  const show = pathname !== "/" && pathname !== "/login";
  if (!show) return null;
  return (
    <button
      aria-label="Volver"
      onClick={() => router.back()}
      className="mr-2 rounded-full w-8 h-8 flex items-center justify-center hover:bg-zinc-100"
    >
      ←
    </button>
  );
}

