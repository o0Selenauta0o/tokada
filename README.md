# Tokada

**Conciertos en vivo donde el público entra con un avatar, se mueve por una sala y platica con quien tiene cerca.**

> Demo de portafolio. Los artistas, los eventos y los precios son inventados, y no se vende nada.

**Verlo en vivo:** [tokada.vercel.app](https://tokada.vercel.app) · **Las 14 pantallas diseñadas:** [tokada.vercel.app/maquetas](https://tokada.vercel.app/maquetas) · **La sala 3D:** [a7-la-sala](https://tokada.vercel.app/maquetas/a7-la-sala.html)

## Qué es

Un concierto en línea suele ser una ventana con un video y un chat que corre demasiado rápido. Tokada es lo otro: una
sala chica (50 personas) donde te ves, te mueves y te escuchas con la gente que está contigo, mientras el artista toca
en vivo. Es sólo en vivo: no hay repeticiones.

Está pensado para artistas chicos: un músico que ya toca en un bar transmite su show, y la gente que no pudo ir entra
a una sala de Tokada con su boleto.

## Qué hay en este repositorio

| | |
|---|---|
| `app/` | La primera portada, en **Next.js 16** (App Router) + React 19 + TypeScript + Tailwind v4, con datos de ejemplo: [/portada-en-codigo](https://tokada.vercel.app/portada-en-codigo). La galería de pantallas también es una página de Next (`app/maquetas/`). |
| `public/landing/` | La portada vigente (diseño v3), que es lo que se ve en `/`. |
| `app/data/pricing.ts` | El cálculo del precio del boleto, en funciones puras, sin base de datos. |
| `public/maquetas/` | Las **14 maquetas interactivas** del recorrido completo: el del público (entrar, comprar, el avatar, la sala, el cierre) y el del artista (registrarse, crear el evento, transmitir, cobrar). Cada una es un HTML suelto con un control «MAQUETA ▸» para recorrer sus estados, en modo claro y oscuro, de 360 px a pantalla completa. |

### La sala (`public/maquetas/a7-la-sala.html`)

La pieza más trabajada. Una sala 3D sencilla hecha con **three.js**, con avatares 2D en pixel art:

- **Cámara ortográfica** (sin perspectiva): así cada píxel del dibujo mide lo mismo en cualquier punto de la sala, y el
  pixel art sólo crece por números enteros (×2, ×3), sin deformarse. Cada dibujo se acomoda además sobre la rejilla de
  píxeles de la pantalla para que no «baile» al caminar.
- **Se camina** con el teclado, tocando el piso o dejando el dedo apretado (el avatar sigue al dedo, como en un
  videojuego, y un toque corto sobre alguien abre su menú); al chocar, el avatar resbala por la orilla en vez de atorarse. Hacia
  dónde mira se decide en el espacio de la pantalla, no en el de la sala: la cámara gira hasta 30° y, si no, voltearía
  al subir o bajar.
- **Voz por cercanía**: un círculo marca hasta dónde oyes, y quien habla lleva un aro a sus pies y un altavoz junto al
  nombre.
- **Pedir platicar** sin texto libre: se elige un mensaje ya escrito (nada que moderar ni números de teléfono). Es una
  máquina de estados (espera → aceptó | no), y si acepta, una flecha 3D te señala dónde está.
- **El artista** es un avatar que se mueve solo según el momento del show: sale por una trampilla, canta, se electrocuta
  si se corta la transmisión y hace una reverencia al final.
- Chat de tres estados, silenciar «sólo para ti», reportar, bloquear solicitudes, modo Espectador y cinco juegos de
  luces que elige el artista.

Tiene una **prueba de interacciones** (61 comprobaciones en Chrome sin ventana: caminar, que nadie se suba al
escenario, el menú, el chat, los botones sin encimarse de 360 a 1280 px…); las comprobaciones nuevas se verifican
primero en rojo contra el código viejo, para saber que saben fallar.

## El plan

| Capa | Tecnología |
|---|---|
| Web | Next.js + Vercel |
| Base de datos, cuentas, tiempo real | Supabase (con RLS) |
| La sala | three.js |
| Video y voz | LiveKit, detrás de un adaptador |
| Pagos | Stripe Connect (marketplace: cobra, verifica al artista y le paga) |

El precio del boleto se calcula con las tarifas publicadas de cada servicio (video, voz, pagos), y su regla se le
muestra a quien compra: se confía en un precio que se entiende.

**Estado:** fase de diseño. La portada y las maquetas están hechas; la base de datos, los pagos y la transmisión, no.

## Correrlo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

Las maquetas se abren directo en el navegador (necesitan internet para cargar three.js y las fuentes).

---

Hecho por [@o0Selenauta0o](https://github.com/o0Selenauta0o), con Claude como compañero de programación.
