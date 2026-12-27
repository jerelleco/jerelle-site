import '../site.css'
import Foot from '@/components/Foot'
import Mustache from '@/components/Mustache'
import People from '@/components/People'
import Top from '@/components/Top'
import Ways from '@/components/Ways'
import Clip from '@/components/Clip'
import { meta } from '@/lib/meta'

export const metadata = meta('/about', 'Jeremy and Danielle McPherson | Jerelle.co', 'Jerelle.co is Jeremy and Danielle McPherson, a husband and wife who tell the stories of southern Alberta businesses in video and photos. Based in Lethbridge.')

export default function About() {
  return (
    <div className="j">
      <Top />
      <main>
        <section className="hero sub">
          <Clip name="hero" />
          <div className="hero-words">
            <h1>It’s the two of us</h1>
            <p>We’re husband and wife, and we run Jerelle.co together in Lethbridge. We think most businesses have a better story than the one on their website. We like finding it, and we like the people we meet along the way.</p>
          </div>
        </section>
        <People />
        <section className="contact"><h2>Tell us yours.</h2><Ways /></section>
      </main>
      <Foot />
      <Mustache />
    </div>
  )
}
