"use client";
import { useParams, useRouter } from "next/navigation";
import { RESTAURANTS } from "@/lib/data";
import { addToCart } from "@/lib/cart";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function RestaurantProfile() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const [isFav, setIsFav] = useState(false);
  const [rating, setRating] = useState(0);
  const r = RESTAURANTS.find((x) => x.slug === params.slug);

  useEffect(() => {
    if (!r) return;
    const rawFavs = localStorage.getItem("favs");
    const favs: string[] = rawFavs ? JSON.parse(rawFavs) : [];
    setIsFav(favs.includes(r.id));

    const rawRatings = localStorage.getItem("ratings");
    const ratings = rawRatings ? JSON.parse(rawRatings) : {};
    setRating(ratings[r.id] || 0);
  }, [r]);

  if (!r) return <div className="p-4">Restaurante no encontrado</div>;

  function toggleFav() {
    if (!r) return;
    const raw = localStorage.getItem("favs");
    const favs: string[] = raw ? JSON.parse(raw) : [];
    const next = favs.includes(r.id) ? favs.filter((x) => x !== r.id) : [...favs, r.id];
    localStorage.setItem("favs", JSON.stringify(next));
    setIsFav(next.includes(r.id));
  }

  function handleRating(value: number) {
    if (!r) return;
    const raw = localStorage.getItem("ratings");
    const ratings = raw ? JSON.parse(raw) : {};
    ratings[r.id] = value;
    localStorage.setItem("ratings", JSON.stringify(ratings));
    setRating(value);
  }

  return (
    <div className="h-full flex flex-col">
      <div className="relative h-40 bg-gradient-to-r from-orange-200 to-yellow-200" />
      <div className="p-4 space-y-4 flex-1 overflow-y-auto pb-24">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">{r.name}</h1>
            <div className="flex items-center space-x-1 mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  className={`text-3xl transition ${
                    star <= rating ? "text-yellow-400" : "text-gray-300"
                  } hover:scale-125`}
                >
                  ★
                </button>
              ))}
              <span className="text-xs text-zinc-500 ml-2">
                {rating ? `${rating}/5` : "Sin calificar"}
              </span>
            </div>

            <div className="text-xs text-zinc-500">{r.category}</div>
          </div>
          <button onClick={toggleFav} className="px-3 py-1 rounded-full text-xs border">
            {isFav ? "★ Favorito" : "☆ Favorito"}
          </button>
        </div>

        <section className="space-y-2">
          <h2 className="text-sm font-medium">Historia</h2>
          <p className="text-sm text-zinc-700">{r.story}</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-sm font-medium">Nuestros valores</h2>
          <ul className="list-disc pl-5 text-sm text-zinc-700">
            {r.values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-medium">Menú</h2>
          <ul className="space-y-2">
            {r.menu.map((d) => (
              <li key={d.id} className="card p-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{d.name}</div>
                  <div className="text-xs text-zinc-500">
                    {d.price.toLocaleString("es-CL", {
                      style: "currency",
                      currency: "CLP",
                    })}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    addToCart({
                      rId: r.id,
                      dishId: d.id,
                      name: `${r.name} · ${d.name}`,
                      price: d.price,
                    });
                    const btn = e.currentTarget as HTMLButtonElement;
                    const old = btn.innerText;
                    btn.disabled = true;
                    btn.innerText = "Agregado ✓";
                    setTimeout(() => {
                      btn.disabled = false;
                      btn.innerText = old;
                    }, 800);
                  }}
                  className="btn btn-primary text-xs"
                >
                  Agregar
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div className="pt-2 flex justify-center">
          <Link
            href={`/cart`}
            className="btn btn-primary px-6 py-3 rounded-full shadow-md text-center"
          >
            Ver carrito
          </Link>
        </div>
      </div>
    </div>
  );
}
