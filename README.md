# Shatter

Shatter is a neon, top-down space-rock shooter. Fly with momentum, split every rock, and use the central gravity well to curve shots around the star.

## Run

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The static site is written to `dist/` and can be served by any static web server.

## Controls

- `Left`/`Right` or `A`/`D`: rotate
- `Up` or `W`: thrust
- `Space`: fire / confirm menu choice
- `Esc` or `P`: pause
- `M`: mute
- `` ` ``: debug overlay
- Menus: `Up`/`Down` (or `W`/`S`) and `Enter`/`Space`

The game also exposes `window.__shatter`, a deterministic automation API for stepping, spawning, and inspecting the simulation.
