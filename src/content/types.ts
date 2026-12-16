export type Lang = 'el' | 'en'

export type Service = {
  no: string
  name: string
  aka: string
  forWhom: string
  included: string[]
}

export type Copy = {
  meta: { title: string }
  notFound: { code: string; title: string; body: string; home: string }
  nav: { services: string; method: string; contact: string; langLabel: string; themeLabel: string }
  hero: {
    kicker: string
    before: string
    websites: string
    tail: string
    cta: string
    secondary: string
    scroll: string
  }
  services: {
    title: string
    intro: string
    cols: { no: string; service: string; forWhom: string }
    included: string
    open: string
    close: string
    items: Service[]
  }
  method: { title: string; steps: { title: string; body: string }[] }
  extras: { title: string; intro: string; items: { name: string; body: string; points: string[] }[] }
  work: { title: string; intro: string; items: { client: string; what: string; link: string }[] }
  contact: { title: string; body: string; emailLabel: string }
  footer: { place: string; rights: string }
}
