import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

/*
  Direction
  - Feel: sunlit, plainspoken, made by hand.
  - Reference world: a Cypriot village workshop's order book (ruled lines,
    numbered jobs, a rubber stamp), in the colours of a whitewashed church:
    lime wash, terracotta domes, blue window crosses.
  - Signature: a large bilingual serif headline that names the real clients,
    and the work shown as a ruled ledger whose rows open up.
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
    '::selection': { bg: 'terracotta', color: 'bone' },
    'a:focus-visible, button:focus-visible': {
      outline: '2px solid',
      outlineColor: 'sea',
      outlineOffset: '3px',
    },
  },
  theme: {
    tokens: {
      colors: {
        bone: { value: '#F2ECE1' }, // lime-washed wall
        paper: { value: '#F8F4EC' },
        ink: { value: '#1D1F22' },
        muted: { value: '#57524A' },
        rule: { value: '#CDC2B0' },
        terracotta: { value: '#B5462A' }, // dome tiles
        clay: { value: '#E58B66' }, // terracotta, for use on ink
        sea: { value: '#1F4C86' }, // window crosses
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
