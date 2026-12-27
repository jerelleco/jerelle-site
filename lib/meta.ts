import type { Metadata } from 'next'

export const SITE = 'https://www.jerelle.co'

export const meta = (path: string, title: string, description: string, image = '/share.jpg'): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Jerelle.co', type: 'website', images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
})
