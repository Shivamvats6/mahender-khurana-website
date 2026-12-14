# Mahender Khurana – Premium Website (React)

React + Vite + Framer Motion + Lenis (smooth scroll).

## Run

```bash
npm install        # one time
npm run dev        # development  -> http://localhost:5173
npm run build      # production build -> /dist
npm run preview    # test the production build
```
Node 18+ required.

## Deploy
Upload the `dist` folder (after `npm run build`).
Single-page routing: every URL must fall back to `index.html`
(`vercel.json` is included for Vercel; on Netlify/Apache/Nginx add the same rewrite).

## Edit content
Everything (text, links, images, team, timeline, media cards) is in **`src/data/content.js`**.
- `site.email` – add the official email; the contact form then opens an email to it.
- `awards` – add verified awards; the Awards page lists them automatically.
- Images live in `public/assets/`.

## Structure
```
src/
  App.jsx            routes, smooth scroll, preloader, page curtain
  components/        Header, MenuOverlay, Footer, Preloader, Cursor, Page
    ui/              Logo, Button, SplitText, WordScroll, Reveal, Parallax, Marquee…
    sections/        HeroHome, StackCards, VenturesScroll, Collections, Blocks…
  pages/             Home, About, Journey, SunderGroup, Leadership, Media, Music, Awards, Contact
  styles/            base.css, layout.css, sections.css, pages.css, responsive.css
```
Colours/fonts: CSS variables at the top of `src/styles/base.css`.
