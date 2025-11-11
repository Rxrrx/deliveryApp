"use client";
import Link from "next/link";

export default function StoryPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="relative h-36 bg-gradient-to-br from-amber-200 via-orange-100 to-yellow-50" />
      <div className="p-5 space-y-5 flex-1 overflow-y-auto pb-24">
        <h1 className="text-xl font-semibold">Nuestra historia</h1>
        <p className="text-sm text-zinc-700">
          Esta app nació con una idea sencilla: que pedir comida a domicilio sea más justo para todos.
          Queremos acortar la distancia entre los restaurantes de barrio y las personas que disfrutan su cocina,
          con comisiones más amables, comunicación cercana y una experiencia cálida y transparente.
        </p>
        <div className="grid grid-cols-1 gap-3">
          <div className="card p-4">
            <h2 className="text-sm font-medium">Cercanía real</h2>
            <p className="text-sm text-zinc-700">Hablamos directo con tu restaurante, sin rodeos. Chat claro, estados visibles y tiempos honestos.</p>
          </div>
          <div className="card p-4">
            <h2 className="text-sm font-medium">Justo para todos</h2>
            <p className="text-sm text-zinc-700">Proponemos costos equilibrados para que pedir sea conveniente y vender, sostenible.</p>
          </div>
          <div className="card p-4">
            <h2 className="text-sm font-medium">Diseño con cariño</h2>
            <p className="text-sm text-zinc-700">Animaciones suaves, toques cálidos y un flujo pensado para acompañarte, no para apurarte.</p>
          </div>
        </div>
        <div className="text-center pt-2">
          <Link href="/" className="btn btn-primary">Explorar restaurantes</Link>
        </div>
      </div>
    </div>
  );
}

