# Softwavers website

Responsive bilingual website for Softwavers Software Workshop Ltd., built with React 19, TypeScript, Vite, and Chakra UI v3. Includes Greek/English content, light/dark appearance, services, process, selected work, and contact information.

## Commands

```bash
npm install
npm run dev      # local development server
npm run build    # type-check and build to dist/
npm run preview  # preview the production build
```

## Structure

- `src/App.tsx` assembles the page sections.
- `src/sections/` contains the hero, services, process, support, work, and contact sections.
- `src/components/layout/` contains the shared site header and footer; `src/components/ui/` contains reusable layout and interface elements.
- `src/content/` contains typed Greek and English copy (`el.ts`, `en.ts`) plus shared content types. Update both language files when editing visible copy.
- `src/config/site.ts` centralizes site identity, brand asset paths, email, and section navigation.
- `src/providers/` manages language and color-mode state. Language follows a `?lang=el` or `?lang=en` override, saved preference, then browser language. Theme preference is managed with `next-themes` and can be changed from the header.
- `src/theme/index.ts` defines shared Chakra color tokens, semantic light/dark colors, fonts, and text styles. `src/global.css` holds the stamp animation and reduced-motion behavior.
- `public/brand/` contains the logo assets.

The site uses the existing brand palette and typography, with responsive Chakra layouts and reusable `Container` and `SectionHeading` components for consistent sizing and hierarchy.
