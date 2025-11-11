Demo de interfaz tipo app móvil sin backend, construida con Next.js 16 + Tailwind.

## Ejecutar local

- Requisitos: Node 18+ y npm.
- Comandos:
  - `npm install` (primera vez o tras clonar)
  - `npm run dev` y abrir `http://localhost:3000`

## Qué incluye

- Marco “teléfono” centrado con notch, header y tab bar.
- Login simple (`/login`) con sesión en `localStorage`.
- Inicio con buscador y botón 📍 para ordenar por cercanía usando geolocalización.
- Perfiles de restaurantes con historia y valores (`/r/[slug]`).
- Pedidos con timeline de estado y transparencia total (`/orders/[id]`).
- Tracking con geolocalización y ETA dinámico simulado (`/orders/track/[id]`).
- Chat directo con restaurante y repartidor (mock) (`/chat/[id]`).
- Favoritos + recomendaciones básicas.
- Estado en `localStorage` (favoritos, carrito, datos de perfil, chat).
- PWA mínimo (manifest) para modo standalone en móviles compatibles.

## Despliegue en Vercel

Opción A (GUI):
- Sube el repo a GitHub/GitLab/Bitbucket.
- En Vercel, Import Project → selecciona el repo → Framework: Next.js → Deploy.

Opción B (CLI):
- `npm i -g vercel`
- En la carpeta `delivery-pwa`: `vercel` (primera vez) y luego `vercel --prod`.

No se requiere base de datos. Todo el estado se guarda en el navegador.
