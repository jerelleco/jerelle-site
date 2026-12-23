import Link from 'next/link'
import './site.css'
import HeroFilm from '@/components/HeroFilm'
import Clip from '@/components/Clip'
import Film from '@/components/Film'
import Top, { BOOK } from '@/components/Top'
import Foot from '@/components/Foot'
import Mustache from '@/components/Mustache'
import { wall } from '@/content/projects'
import { getServices, getProcess } from '@/lib/content'

const MUSTACHE = 'M383.6 39.1C339.7 43.7 287.2 73.5 232.5 124.9 162.3 190.8 87.4 209.8 52.7 170.5 35 150.6 31.8 114.3 45.2 87 57.2 62.4 84.7 49.6 106.6 58.4L110.5 60 106.6 56.5C82.7 35.2 33.2 57.8 17.7 97.1 1.6 137.6 15.9 201.6 49.2 238.6 108.9 304.6 201.5 323.5 272.4 284 283 278.1 283 278.1 277.9 284.7 267.2 298.4 245.5 309.7 223.3 313.2 212.5 314.8 214.3 315.5 233.1 317 363.7 327.4 468.2 278.6 498.5 193.2L499.8 189.5 501 192.5C536.5 274.6 608.9 315.4 723.2 317.7 760 318.4 797.6 315.7 779.1 313.6 757.7 311.2 733.5 299 722.6 285.2 716.9 278.1 717 278.1 726.6 283.5 795.4 322.8 885.9 306 946.3 243 993.5 193.8 1003.3 109.9 966.4 72.7 942.1 48.1 914.6 41.6 894.3 55.6 887.7 60.1 887.9 60.4 895.5 57.8 949 39.7 987.6 128.9 945 172.1 908.3 209.2 836.3 190 767 124.5 712.8 73.2 659.2 43.4 613.2 38.9 563.2 34 515.7 65 502.5 111.3 500.1 119.5 499.9 119.5 497.7 111.7 483.6 63.8 436.2 33.5 383.6 39.1'

export default function Home() {
  const services = getServices()
  const { steps } = getProcess()
  return (
    <div className="j">
      <Top />
      <main>
        <section className="hero">
          <HeroFilm />
          <div className="hero-words">
            <h1><span>Real marketing </span><span>for real business.</span></h1>
            <p>Commercial photo and video for southern Alberta businesses that want to show up bigger than their competitors.</p>
          </div>
        </section>

        <section className="work" id="work">
          <h2>Just real work for real businesses.</h2>
          {wall.map((row, i) => (
            <div className="row" key={i}>
              {row.map((p) => (
                <figure className="tile" key={p.name} style={{ '--r': p.ratio } as React.CSSProperties}>
                  <div className="shot">{p.video && p.film ? <Film name={p.video} film={p.film} label={`${p.name}: ${p.kind}`} /> : p.video ? <Clip name={p.video} label={`${p.name}: ${p.kind}`} /> : <img src={`/work/${p.image}.webp`} alt={`${p.name}: ${p.kind}`} loading="lazy" />}</div>
                  <figcaption><b>{p.name}</b><span>{p.kind}</span>{p.page && <Link href={p.page}>See how we made it</Link>}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </section>

        <section className="services" id="services">
          <h2>What we do</h2>
          {services.map((s) => (
            <article className="price" key={s.id}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <strong>{s.price?.replace('Starting at', 'From')}</strong>
            </article>
          ))}
        </section>

        <section className="people" id="people">
          <div className="faces">
            <figure className="person"><img src="/people/danielle.webp" alt="Danielle McPherson" loading="lazy" /><figcaption><h2>Danielle</h2><p>Runs the projects and keeps everything behind the scenes together. Works the shoots with Jeremy, takes the photos on many of them, and is a whiz at video as well.</p></figcaption></figure>
            <figure className="person"><img src="/people/jeremy.webp" alt="Jeremy McPherson" loading="lazy" /><figcaption><h2>Jeremy</h2><p>Based in Lethbridge. Works with people who&apos;d rather have a real conversation than sit through a pitch deck.</p></figcaption></figure>
          </div>
          <div className="onset">
            <img src="/people/danielle-camera.webp" alt="Danielle taking photos" loading="lazy" />
            <img src="/people/jeremy-camera.webp" alt="Jeremy filming a parade" loading="lazy" />
          </div>
        </section>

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
          <div className="ways"><a className="btn" href={BOOK}>Book a call</a><a href="tel:+13065151774">306 515-1774</a><a href="mailto:hello@jerelle.co">hello@jerelle.co</a></div>
        </section>
      </main>
      <Foot />
      <Mustache />
    </div>
  )
}
