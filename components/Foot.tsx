import Link from 'next/link'

export default function Foot() {
  return (
    <footer>
      <span>© 2026 Jerelle.co, Lethbridge, AB</span>
      <Link href="/video-production">Video production</Link>
      <Link href="/photography">Photography</Link>
      <Link href="/events">Events</Link>
      <Link href="/monthly-content">Monthly content</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      {/* Plain link: vercel.json serves /stachy from outside this app */}
      <a href="/stachy">Meet Stachy</a>
    </footer>
  )
}
