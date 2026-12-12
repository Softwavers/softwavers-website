import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

/*
  Direction
  - Feel: sunlit, plainspoken, made by hand.
  - Reference world: a Cypriot village workshop's order book (ruled lines,
    numbered jobs, a rubber stamp), in the colours of the Softwavers logo:
    off-white, slate blue (trident) and sage (the wave).
  - Colour rules: slate is the accent and the dark band; sage is only for
    rules, underlines and large numerals (3:1 on the background, too light
    for small text); body text is a deep slate, never pure black.
  - Signature: a large serif headline whose service words link to a ruled
    services ledger whose rows open up, and a blank "new job" ticket with a
    rubber stamp in the hero.
  - Rules: no rounded corners, no shadows. Separation comes from rules (lines)
    and colour blocks.
*/

const config = defineConfig({
  globalCss: {
    'html': {
      scrollBehavior: 'smooth',
      scrollPaddingTop: '72px',
    },
    'body': {
      bg: 'bone',
      color: 'ink',
      fontFamily: 'body',
      fontSize: '1.0625rem',
      lineHeight: '1.6',
      fontFeatureSettings: '"kern", "liga"',
    },
    '::selection': { bg: 'slate', color: 'bone' },
    'a:focus-visible, button:focus-visible': {
      outline: '2px solid',
      outlineColor: 'slate',
      outlineOffset: '3px',
    },
  },
  theme: {
    tokens: {
      colors: {
        // From the logo
        bone: { value: '#F2F1EC' }, // logo background
        slate: { value: '#365B6D' }, // trident and wordmark
        sage: { value: '#6C9286' }, // the wave
        // Derived from the logo colours
        paper: { value: '#F8F7F3' },
        ink: { value: '#1C3140' }, // deep slate, for text
        muted: { value: '#4E6470' },
        rule: { value: '#CCD3D2' },
        foam: { value: '#BFD6CC' }, // light sage, for text on slate
      },
      fonts: {
        heading: { value: "'Noto Serif Display Variable', 'Noto Serif', Georgia, serif" },
        body: { value: "'Commissioner Variable', 'Helvetica Neue', Arial, sans-serif" },
        mono: { value: "'JetBrains Mono Variable', ui-monospace, Menlo, monospace" },
      },
      radii: {
        none: { value: '0' },
        '2xs': { value: '0' },
        xs: { value: '0' },
        sm: { value: '0' },
        md: { value: '0' },
        lg: { value: '0' },
        xl: { value: '0' },
        '2xl': { value: '0' },
        l1: { value: '0' },
        l2: { value: '0' },
        l3: { value: '0' },
      },
    },
  },
})

export const system = createSystem(defaultConfig, config)
