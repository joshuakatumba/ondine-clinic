# Ondine Clinic

A concept website for a plastic surgery clinic for women. Sixteen pages: procedures, care team, before and after drawings, advice and contact. Built with React and Vite.

This is a sample site: the clinic is not real, and the form checks what you type but sends nothing.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Change things

| What | Where |
| --- | --- |
| Phone, WhatsApp, address, team, drawings | `src/content/site.js` |
| Procedures | `src/content/procedures.json` |
| Advice articles | `src/content/articles.json` |
| Colours and sizes | top of `src/styles.css` |
| Photos | `public/img`, and the list in `src/lib.js` |

Vercel builds and publishes every push to `main`.
