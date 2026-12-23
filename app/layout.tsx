import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Archivo } from 'next/font/google'
import './globals.css'
import MetaPixel from '@/components/MetaPixel'
import CalendlyTracker from '@/components/CalendlyTracker'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import MicrosoftClarity from '@/components/MicrosoftClarity'
import AnalyticsProvider from '@/components/AnalyticsProvider'

const sofiaPro = localFont({
  src: [
    {
      path: '../public/fonts/Sofia-Pro-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Sofia-Pro-Bold.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-sofia',
})

const oohBaby = localFont({
  src: '../public/fonts/OoohBaby-Regular.ttf',
  variable: '--font-ooh-baby',
})

const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-display' })

// Only the live site reports visits: previews and local runs would pollute the ad pixel.
const live = process.env.VERCEL_ENV === 'production'

export const metadata: Metadata = {
  title: 'Jerelle.co | Commercial Photo & Video | Southern Alberta',
  description: 'Real marketing for real business. Commercial photography and video production that actually drives results.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sofiaPro.variable} ${oohBaby.variable} ${display.variable}`}>
      <body className={sofiaPro.className}>
        {live && <><GoogleAnalytics /><MicrosoftClarity /><MetaPixel /><CalendlyTracker /></>}
        <AnalyticsProvider>
          {children}
        </AnalyticsProvider>
      </body>
    </html>
  )
}
