export type Dish = {
  id: string;
  name: string;
  price: number; // cents CLP
  desc?: string;
};

export type Restaurant = {
  id: string;
  slug: string;
  name: string;
  category: string;
  etaMin: number; // base ETA minutes
  lat: number;
  lng: number;
  story: string;
  values: string[];
  menu: Dish[];
};

export const RESTAURANTS: Restaurant[] = [
  {
    id: "r1",
    slug: "sushi-go",
    name: "Sushi Go",
    category: "Japonesa",
    etaMin: 25,
    lat: -33.0458,
    lng: -71.6200,
    story:
      "Nacimos en un pequeño local familiar con la idea de acercar el sushi fresco y honesto al barrio.",
    values: ["Producto local", "Pesca responsable", "Cocina abierta"],
    menu: [
      { id: "m1", name: "Roll Salmón", price: 5990, desc: "8 bocados, queso crema" },
      { id: "m2", name: "Tuna Nigiri (6)", price: 5490 },
      { id: "m3", name: "Tempura Camarón", price: 6290 },
      { id: "m4", name: "Gyosas (5)", price: 3990 },
      { id: "m5", name: "Yakisoba", price: 6790 },
      { id: "m6", name: "Miso Soup", price: 1990 },
    ],
  },
  {
    id: "r6",
    slug: "ramen-house",
    name: "Ramen House",
    category: "Japonesa",
    etaMin: 19,
    lat: -33.0502,
    lng: -71.6144,
    story: "Caldo 12 horas, fideos caseros y toppings de estación.",
    values: ["Caldo lento", "Fideos artesanales"],
    menu: [
      { id: "m1", name: "Shoyu Ramen", price: 7990 },
      { id: "m2", name: "Tonkotsu Ramen", price: 8990 },
      { id: "m3", name: "Gyozas (6)", price: 4290 },
    ],
  },
  {
    id: "r7",
    slug: "arepa-club",
    name: "Arepa Club",
    category: "Venezolana",
    etaMin: 24,
    lat: -33.0488,
    lng: -71.6189,
    story: "Arepas rellenas al momento con ingredientes frescos.",
    values: ["Casero", "Rápido"],
    menu: [
      { id: "m1", name: "Reina Pepiada", price: 5990 },
      { id: "m2", name: "Pabellón", price: 6490 },
      { id: "m3", name: "Domino", price: 5690 },
    ],
  },
  {
    id: "r8",
    slug: "tandoori",
    name: "Tandoori",
    category: "India",
    etaMin: 26,
    lat: -33.0475,
    lng: -71.6108,
    story: "Currys aromáticos y naan al horno tandoor.",
    values: ["Especias del mundo", "Vegetarian friendly"],
    menu: [
      { id: "m1", name: "Butter Chicken", price: 8990 },
      { id: "m2", name: "Chana Masala", price: 7490 },
      { id: "m3", name: "Naan de ajo", price: 1990 },
    ],
  },
  {
    id: "r2",
    slug: "napoli",
    name: "Pizzería Napoli",
    category: "Italiana",
    etaMin: 20,
    lat: -33.0469,
    lng: -71.6123,
    story:
      "Recetas napolitanas heredadas de la Nonna. Masa madre, 48 horas de fermentación.",
    values: ["Hecho a mano", "Ingredientes DOP", "Cultura de barrio"],
    menu: [
      { id: "m1", name: "Margherita", price: 7990 },
      { id: "m2", name: "Pepperoni", price: 8990 },
      { id: "m3", name: "Cuatro Quesos", price: 9490 },
      { id: "m4", name: "Prosciutto e Rucola", price: 10490 },
      { id: "m5", name: "Vegetariana", price: 8690 },
      { id: "m6", name: "Calzone", price: 9990 },
    ],
  },
  {
    id: "r3",
    slug: "don-tacos",
    name: "Don Tacos",
    category: "Mexicana",
    etaMin: 30,
    lat: -33.0495,
    lng: -71.6227,
    story:
      "Taquería callejera con tortillas de maíz nixtamalizado y salsas caseras diarias.",
    values: ["Nixtamal", "Salsas frescas", "Picante sincero"],
    menu: [
      { id: "m1", name: "Tacos al Pastor (3)", price: 5990 },
      { id: "m2", name: "Tacos de Asada (3)", price: 6290 },
      { id: "m3", name: "Quesadilla", price: 4990 },
      { id: "m4", name: "Burrito", price: 6690 },
      { id: "m5", name: "Totopos con Guac", price: 3990 },
      { id: "m6", name: "Churros", price: 2990 },
    ],
  },
  {
    id: "r4",
    slug: "green-bowl",
    name: "Green Bowl",
    category: "Saludable",
    etaMin: 18,
    lat: -33.0472,
    lng: -71.6155,
    story: "Bowls frescos con bases de granos y proteínas vegetales.",
    values: ["Veggie friendly", "Local y de estación"],
    menu: [
      { id: "m1", name: "Bowl Quinoa", price: 7490 },
      { id: "m2", name: "Bowl Pollo Thai", price: 7990 },
      { id: "m3", name: "Wrap Hummus", price: 5490 },
      { id: "m4", name: "Ensalada César", price: 5990 },
      { id: "m5", name: "Jugo Cold Press", price: 2990 },
      { id: "m6", name: "Brownie vegano", price: 2490 },
    ],
  },
  {
    id: "r5",
    slug: "burger-lab",
    name: "Burger Lab",
    category: "Hamburguesas",
    etaMin: 22,
    lat: -33.0510,
    lng: -71.6177,
    story: "Carnes smash, panes de papa y salsas de la casa.",
    values: ["Papas caseras", "Cortes premium"],
    menu: [
      { id: "m1", name: "Cheeseburger", price: 6990 },
      { id: "m2", name: "Doble Smash", price: 8990 },
      { id: "m3", name: "BBQ Bacon", price: 9490 },
      { id: "m4", name: "Veggie Burger", price: 7990 },
      { id: "m5", name: "Papas Fritas", price: 2990 },
      { id: "m6", name: "Milkshake", price: 3490 },
    ],
  },
];

export function kmDistance(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371; // km
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const sinDLat = Math.sin(dLat / 2);
  const sinDLon = Math.sin(dLon / 2);
  const c = 2 * Math.asin(Math.sqrt(sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon));
  return R * c;
}

export function etaText(baseMin: number, distanceKm?: number) {
  let min = baseMin;
  if (typeof distanceKm === "number") {
    // muy simple: +2 min por cada km sobre 2km
    min = Math.round(baseMin + Math.max(0, distanceKm - 2) * 2);
  }
  return `${min}-${min + 8} min`;
}
