# Deathometer (Earthtime)

A real-time 3D WebGL observatory visualizing modeled global mortality estimates, the live day–night terminator, and national rhythms.

## Project Structure

- `index.html` — Semantic HTML5 document, metadata, and layout
- `styles.css` — Dark/light theme tokens, responsive desktop/mobile glassmorphism UI
- `app.js` — Three.js 3D globe shaders, GSAP transitions, Web Audio synthesizer, and live counters

## Local Preview

Serve the folder with any static file server:

```powershell
npx serve .
```

or with Python:

```powershell
python -m http.server 8080
```

## Controls

- **Drag** to rotate the globe, **scroll / pinch** to zoom
- **Click** any live entry or country to fly to it
- `Space` Pause / resume
- `1` `2` `3` Playback speed (`1×`, `10×`, `60×`)
- `R` Reset globe view
- `T` Toggle dark / light theme
- `M` Toggle ambient sound
- `Q` Quiet view
- `?` About & methodology

## Publishing

This is a zero-build static site. Push to GitHub and enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**, or deploy directly to Netlify, Vercel, or Cloudflare Pages.
