import type { MetadataRoute } from 'next'
import { pages } from '@/content/pages'
import { SITE } from '@/lib/meta'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', ...Object.values(pages).map((p) => p.path), '/work/kb-heating', '/about', '/contact', '/discovery', '/stachy'].map((path) => ({ url: SITE + path }))
}
