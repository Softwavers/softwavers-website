# Softwavers website

Bilingual (Greek / English) site for the Softwavers studio. React + Vite + Chakra UI v3.

```bash
npm install
npm run dev      # local preview
npm run build    # production files in dist/
```

- **All text** lives in `src/content.ts`, once in `el` and once in `en`. Edit both.
- **Email address**: `site.email` in `src/content.ts` is a placeholder (`hello@softwavers.example`). Replace it before publishing.
- **Case-study images** are in `public/work/` (taken from the Sotira, CreAte by Costa and Honeymooners projects).
- **Brand**: colours come from the logo: off-white `#F2F1EC`, slate `#365B6D`, sage `#6C9286`. Logo files (mark, wordmark, favicon, full logo) are in `public/brand/`.
- **Theme** (colours, fonts, zero radius) is in `src/theme.ts`; the stamp rotation and ledger open/close transition are in `src/global.css`.
- Language: Greek by default for Greek browsers, English otherwise; the choice is remembered. `?lang=el` or `?lang=en` forces one.
