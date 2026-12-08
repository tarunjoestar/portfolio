# Tarun — Portfolio (`CV—'26`)

A zero-dependency personal developer portfolio for **Tarun Arumugam** ([@tarunjoestar](https://github.com/tarunjoestar)), built in pure HTML, CSS, and vanilla JavaScript with an editorial monochrome + electric cobalt (`#000000` / `#FFFFFF` / `#0019FF`) design system.

## Features

- **Editorial Typography**: Combines **Switzer**, **Cormorant** (italic accents), **DM Mono**, and **Uncut Sans Variable**.
- **Animated WebGL Shader Banner**: Real-time grainy fluid mesh gradient (`#shaderCanvas`) with a Canvas2D fallback, capped mobile DPR, and automatic pause when off-screen or hidden.
- **Interactive Skills Typography**: Pointer-reactive kinetic words in `#skillsStatement` with proximity lift/scale, electric-blue stack keyword highlights, and touch support on mobile.
- **Architectural Grid Overlay (`⌗`)**: Toggleable 7-column desktop / 4-column mobile layout grid in the auto-hiding fixed header.
- **Live IST Clock & Barcode Mark**: Real-time `Asia/Kolkata` clock alongside geographic coordinates (`10.7282° N, 79.0184° E`) and a CSS barcode mark.
- **Scroll & Hover Animations**: Word-by-word headline reveal, 3D perspective card transitions (`IntersectionObserver`), sticky Systems Philosophy section, roll-up links, and full-width `#0019FF` hover-sweep footer rows.
- **Mobile Optimized**: `svh` viewport sizing, clamped fluid type scales, `viewport-fit=cover` safe-area padding, `@media (hover: hover)` gating, and `prefers-reduced-motion` support.

## Showcased Projects

| Project | Stack | Links |
| --- | --- | --- |
| **GOJO Visualizer** | Three.js, MediaPipe | [GitHub](https://github.com/tarunjoestar/GOJO) |
| **VoxelCloud Sandbox** | TypeScript, WebGL2, Express, WebSockets, MongoDB | [GitHub](https://github.com/tarunjoestar/Minecraft-sandbox) |
| **Type Garden** | HTML5 Canvas, JavaScript | [Live](https://tarunjoestar.github.io/type-garden/) · [GitHub](https://github.com/tarunjoestar/type-garden) |
| **Azumanga Dreamscape** | JavaScript, MediaPipe | [Live](https://chiyos-dad-dreamscape.vercel.app) · [GitHub](https://github.com/tarunjoestar/azumanga) |
| **DASH Art Studio** | React 19, TypeScript, Vite | [Live](https://tarunjoestar.github.io/dash/) · [GitHub](https://github.com/tarunjoestar/dash) |
| **DSA** | C++ (119+ LeetCode solutions) | [GitHub](https://github.com/tarunjoestar/DSA) |

## Project Structure

```text
.
├── assets/
│   ├── azumanga.jpg
│   ├── favicon.png
│   ├── gojo.jpg
│   ├── minecraft-sandbox.jpg
│   ├── phil1.png
│   ├── phil2.png
│   ├── phil3.png
│   └── type-garden.jpg
├── scripts/
│   └── main.js
├── styles/
│   ├── fonts.css
│   └── vitae.css
├── index.html
├── server.mjs
└── README.md
```

## Run Locally

No `npm install` or build step required. Using Node.js:

```bash
node server.mjs
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173) in your browser.

## Deployment

All assets and stylesheets use relative `./` paths, so the repository works out of the box with **GitHub Pages** (`main` branch, `/ (root)`) or any static host such as **Vercel**.

## Contact

- **GitHub**: [@tarunjoestar](https://github.com/tarunjoestar)
- **LinkedIn**: [Tarun Arumugam](https://linkedin.com/in/tarun-arumugam-97ba14365)
- **Email**: [contact.tarun2006@gmail.com](mailto:contact.tarun2006@gmail.com)
