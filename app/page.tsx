import Link from 'next/link'
import './site.css'
import HeroFilm from '@/components/HeroFilm'
import Clip from '@/components/Clip'
import People from '@/components/People'
import Top, { BOOK } from '@/components/Top'
import Wall from '@/components/Wall'
import Ways from '@/components/Ways'
import Foot from '@/components/Foot'
import Mustache from '@/components/Mustache'
import { problems } from '@/content/problems'
import { wall } from '@/content/projects'
import { pageFor } from '@/content/pages'
import { meta, SITE } from '@/lib/meta'
import { getServices, getProcess } from '@/lib/content'

const MUSTACHE = 'M383.6 39.1C339.7 43.7 287.2 73.5 232.5 124.9 162.3 190.8 87.4 209.8 52.7 170.5 35 150.6 31.8 114.3 45.2 87 57.2 62.4 84.7 49.6 106.6 58.4L110.5 60 106.6 56.5C82.7 35.2 33.2 57.8 17.7 97.1 1.6 137.6 15.9 201.6 49.2 238.6 108.9 304.6 201.5 323.5 272.4 284 283 278.1 283 278.1 277.9 284.7 267.2 298.4 245.5 309.7 223.3 313.2 212.5 314.8 214.3 315.5 233.1 317 363.7 327.4 468.2 278.6 498.5 193.2L499.8 189.5 501 192.5C536.5 274.6 608.9 315.4 723.2 317.7 760 318.4 797.6 315.7 779.1 313.6 757.7 311.2 733.5 299 722.6 285.2 716.9 278.1 717 278.1 726.6 283.5 795.4 322.8 885.9 306 946.3 243 993.5 193.8 1003.3 109.9 966.4 72.7 942.1 48.1 914.6 41.6 894.3 55.6 887.7 60.1 887.9 60.4 895.5 57.8 949 39.7 987.6 128.9 945 172.1 908.3 209.2 836.3 190 767 124.5 712.8 73.2 659.2 43.4 613.2 38.9 563.2 34 515.7 65 502.5 111.3 500.1 119.5 499.9 119.5 497.7 111.7 483.6 63.8 436.2 33.5 383.6 39.1'

export const metadata = meta('/', 'Video Production & Photography in Lethbridge | Jerelle.co', 'Jeremy and Danielle tell the stories of southern Alberta businesses in video and photos, so the right customers and the right people find them. Based in Lethbridge.')

const business = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#business`,
  name: 'Jerelle.co',
  url: SITE,
  image: `${SITE}/share.jpg`,
  description: 'Video production and photography that tells the stories of southern Alberta businesses.',
  telephone: '+1-306-515-1774',
  email: 'hello@jerelle.co',
  address: { '@type': 'PostalAddress', addressLocality: 'Lethbridge', addressRegion: 'AB', addressCountry: 'CA' },
  areaServed: 'Southern Alberta',
  founder: [{ '@type': 'Person', name: 'Jeremy McPherson' }, { '@type': 'Person', name: 'Danielle McPherson' }],
  knowsAbout: ['Video production', 'Commercials', 'Branding photography', 'Lifestyle photography', 'Event photography'],
}

export default function Home() {
  const services = getServices()
  const { steps } = getProcess()
  return (
    <div className="j">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <Top />
      <main>
        <section className="hero">
          <HeroFilm />
          <div className="hero-words">
            <h1><span>You’ve got a story </span><span>worth telling.</span></h1>
            <p>Can’t find good people? Losing work to the other guy? We’re Jeremy and Danielle. We find the story and film it.</p>
          </div>
        </section>

        <section className="stories" id="problems">
          <h2>Which one sounds like you?</h2>
          {problems.map((p, i) => (
            <details key={p.id} id={p.id} open={i === 0}>
              <summary><h3>“{p.says}”</h3></summary>
              <div className="scene">
                <figure className={p.id === 'brand' ? 'tall' : undefined}><Clip name={p.clip} label={`${p.from} footage`} /><figcaption>Footage from our work with {p.from}</figcaption></figure>
                <div>
                  <p>{p.scene}</p>
                  <h4>The story worth telling</h4>
                  <p>{p.story}</p>
                  <h4>Where you use it</h4>
                  <p>{p.use}</p>
                  <a className="btn" href={BOOK}>Talk to us about this</a>
                </div>
              </div>
            </details>
          ))}
          <p className="other">Stuck on something else? <Link href="/contact">Tell us what it is.</Link> If a story won’t help, we’ll say so.</p>
        </section>

        <section className="proof">
          <h2>Then we plan it, so it turns out.</h2>
          <p>KB Heating wanted a commercial for Disney+. We worked out the idea with them and storyboarded it, so they knew what they were getting before we filmed it.</p>
          <div className="pair heads" aria-hidden="true"><b>What KB approved</b><b>What we filmed</b></div>
          <div className="pair"><img src="/work/kb/board-16.webp" alt="Storyboard frame: a kid on the sectional" loading="lazy" /><div className="shot"><Clip name="kb-16" label="The finished shot" /></div></div>
          <Link className="btn" href="/work/kb-heating">See how we made it</Link>
        </section>

        <section className="work" id="work">
          <h2>Just real work for real businesses.</h2>
          <Wall rows={wall} />
        </section>

        <section className="services" id="services">
          <h2>What we do</h2>
          {services.map((s) => (
            <article className="price" key={s.id}>
              <h3><Link href={pageFor(s.id)}>{s.title}</Link></h3>
              <p>{s.description}</p>
              <strong>{s.price?.replace('Starting at', 'From')}</strong>
            </article>
          ))}
        </section>

        <People />

        <section className="process">
          <h2>How we work together</h2>
          <ol>{steps.map((s: { title: string; description: string }) => <li key={s.title}><h3>{s.title}</h3><p>{s.description}</p></li>)}</ol>
        </section>

        <section className="contact" id="contact">
          <div className="window">
            <Clip name="hero" />
            <svg viewBox="0 0 1000 356" preserveAspectRatio="none" aria-hidden="true"><path fillRule="evenodd" d={`M-2-2H1002V358H-2Z${MUSTACHE}Z`} /></svg>
          </div>
          <h2>Let&apos;s figure out if this makes sense.</h2>
          <Ways />
        </section>
      </main>
      <Foot />
      <Mustache />
    </div>
  )
}
