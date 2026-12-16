import { en } from './en'
import { el } from './el'
import type { Copy, Lang } from './types'

export { site } from '..//config/site'
export type { Copy, Lang, Service } from './types'

export const copy: Record<Lang, Copy> = { el, en }
