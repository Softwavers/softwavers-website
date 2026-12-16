import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

const config = defineConfig({
  globalCss: {
    html: { scrollBehavior: 'smooth', scrollPaddingTop: '104px' },
    body: {
      bg: 'page',
      color: 'text',
      fontFamily: 'body',
      lineHeight: '1.6',
      fontFeatureSettings: '"kern", "liga"',
    },
    '::selection': { bg: 'brand.500', color: 'white' },
  },
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#F8F7F3' },
          100: { value: '#F2F1EC' },
          200: { value: '#BFD6CC' },
          300: { value: '#6C9286' },
          400: { value: '#6C9286' },
          500: { value: '#365B6D' },
          600: { value: '#2C4B5A' },
          700: { value: '#243D49' },
          800: { value: '#1C3140' },
          900: { value: '#14242E' },
          950: { value: '#0E1921' },
        },
        bone: { value: '#F2F1EC' },
        slate: { value: '#365B6D' },
        sage: { value: '#6C9286' },
        paper: { value: '#F8F7F3' },
        ink: { value: '#1C3140' },
        muted: { value: '#4E6470' },
        rule: { value: '#CCD3D2' },
        foam: { value: '#BFD6CC' },
      },
      fonts: {
        heading: { value: "'Noto Serif Display Variable', Georgia, serif" },
        body: { value: "'Commissioner Variable', Arial, sans-serif" },
        mono: { value: "'JetBrains Mono Variable', monospace" },
      },
    },
    semanticTokens: {
      colors: {
        page: { value: { base: '#F2F1EC', _dark: '#111c23' } },
        surface: { value: { base: '#F8F7F3', _dark: '#1b2a33' } },
        surfaceSubtle: { value: { base: '#F8F7F3', _dark: '#182830' } },
        text: { value: { base: '#1C3140', _dark: '#F2F1EC' } },
        textMuted: { value: { base: '#4E6470', _dark: '#b4c9c5' } },
        borderSubtle: { value: { base: '#6F8990', _dark: '#38515a' } },
        borderStrong: { value: { base: '#6F8990', _dark: '#5f7d86' } },
        rowActive: { value: { base: '#E3EAE6', _dark: '#243a45' } },
        brand: {
          solid: { value: { base: '#365B6D', _dark: '#91bca9' } },
          contrast: { value: { base: '#F2F1EC', _dark: '#111c23' } },
          fg: { value: { base: '#365B6D', _dark: '#91bca9' } },
          muted: { value: { base: '#BFD6CC', _dark: '#29453f' } },
          subtle: { value: { base: '#E3EAE6', _dark: '#243a45' } },
          emphasized: { value: { base: '#2C4B5A', _dark: '#BFD6CC' } },
          focusRing: { value: { base: '#365B6D', _dark: '#91bca9' } },
        },
        secondary: {
          solid: { value: { base: '#6C9286', _dark: '#BFD6CC' } },
          contrast: { value: { base: '#1C3140', _dark: '#111c23' } },
          fg: { value: { base: '#365B6D', _dark: '#BFD6CC' } },
          muted: { value: { base: '#BFD6CC', _dark: '#29453f' } },
          subtle: { value: { base: '#E3EAE6', _dark: '#243a45' } },
          emphasized: { value: { base: '#5B8074', _dark: '#91bca9' } },
          focusRing: { value: { base: '#6C9286', _dark: '#BFD6CC' } },
        },
        accent: { value: { base: '#365B6D', _dark: '#91bca9' } },
        accentSubtle: { value: { base: '#BFD6CC', _dark: '#29453f' } },
        footerText: { value: { base: '#4E6470', _dark: '#b4c9c5' } },
      },
    },
    textStyles: {
      display: { value: { fontFamily: 'heading', fontWeight: '400', lineHeight: '1.05', letterSpacing: '-0.03em', fontSize: { base: '4xl', md: '6xl', lg: '7xl' } } },
      sectionTitle: { value: { fontFamily: 'heading', fontWeight: '400', lineHeight: '1.1', letterSpacing: '-0.02em', fontSize: { base: '3xl', md: '5xl' } } },
      cardTitle: { value: { fontFamily: 'heading', fontWeight: '500', lineHeight: '1.2', fontSize: { base: 'xl', md: '2xl' } } },
      eyebrow: { value: { fontFamily: 'mono', fontWeight: '600', fontSize: 'xs', letterSpacing: '0.08em', textTransform: 'uppercase' } },
    },
  },
})

export const system = createSystem(defaultConfig, config)
