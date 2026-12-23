# 0xKales portfolio

A black and white arcade. The site is strictly 1 bit, and the only colour comes from the project footage.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # typecheck and production build
```

No environment variables are needed.

## Change things

| What | Where |
| --- | --- |
| Projects on the work page | `src/data/projects.ts` |
| Work history, education, skills, links | `src/data/career.ts` |
| Home page stories | `src/data/cases.ts` |
| Resume download | `public/Maruf_Olarewaju_Resume.pdf` |
| Social share image | `public/og.png` |
| Colours and fonts | `src/styles/tokens.css` |
| Preview videos and posters | `public/reels/<slug>.mp4` and `<slug>.jpg` |

To add a project, add an entry to `projects.ts` and put a silent 800x500 MP4 and a 640x400 JPG with the same slug in `public/reels`.

## Good to know

- `src/lib/dither.ts` turns each video frame black and white in the browser.
- `src/three/cabinet.ts` draws the 3D cabinet. Its screen plays the same reels.
- The contact form opens the visitor's mail app. There is no mail server behind it.
- `vercel.json` sends direct links such as `/projects` to the app.
- Motion is switched off for visitors who ask their system for less of it.
