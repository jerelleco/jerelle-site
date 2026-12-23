import Link from 'next/link'

export const BOOK = 'https://calendly.com/jerelle-co/30min'

export default function Top() {
  return (
    <header className="top">
      <Link href="/" aria-label="Jerelle.co home"><img src="/logo-white.svg" alt="Jerelle.co" width="150" height="65" /></Link>
      <nav aria-label="Main"><Link href="/#work">Work</Link><Link href="/#services">Services</Link><Link href="/#people">About</Link><a className="btn" href={BOOK}>Book a call</a></nav>
    </header>
  )
}
