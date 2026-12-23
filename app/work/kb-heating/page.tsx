import type { Metadata } from 'next'
import '../../site.css'
import Clip from '@/components/Clip'
import Film from '@/components/Film'
import Foot from '@/components/Foot'
import Mustache from '@/components/Mustache'
import Top, { BOOK } from '@/components/Top'

const title = 'KB Heating & Air Conditioning: a Disney+ commercial | Jerelle.co'
const description = 'KB came to us for a Disney+ commercial. See the ideas we worked through together, the storyboard they approved and the finished film.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.jerelle.co'),
  title,
  description,
  alternates: { canonical: '/work/kb-heating' },
  openGraph: { title, description, url: '/work/kb-heating', images: [{ url: '/work/kb/share.jpg', width: 1200, height: 630 }] },
}

// Titles and opening lines from the pitch KB was sent, May 2026.
const ideas = [
  { name: 'The Explorer', line: 'Every great explorer needs a map.' },
  { name: 'The Wish', line: 'You spend the whole day chasing them.', picked: true },
  { name: 'Before the Streetlights', line: 'We were on our bikes the second we finished breakfast.' },
]

// Shot numbers and directions from the storyboard. Each has board-N.webp and a kb-N clip of the finished shot.
const shots = [
  { n: 2, note: 'Mom’s hand sliding down the white handrail as she descends.' },
  { n: 6, note: 'Thermostat sharp in foreground. Mom soft in background.' },
  { n: 7, note: 'Follow shot behind Mom as she moves through the hallway toward the living room.' },
  { n: 14, note: 'Kid pushes through the sliding glass door from outside.' },
  { n: 16, note: 'Kid on the sectional, completely still and at ease.' },
  { n: 21, note: 'Floor level. Vent slats sharp in foreground.' },
  { n: 18, note: 'Mom reading a book while cuddled with the child.' },
]

export default function KBHeating() {
  return (
    <div className="j">
      <Top />
      <main>
        <div className="lead"><Film name="kb" film="kb-full" label="KB Heating & Air Conditioning: Disney+ commercial" /></div>

        <section className="story">
          <h1>KB Heating &amp; Air Conditioning</h1>
          <p>KB came to us asking for a commercial for their Disney+ ads. We came up with the idea alongside them, storyboarded it so they could see what it would look like, then filmed it. They were in the front seat the whole time.</p>
        </section>

        <section className="ideas">
          <h2>We worked out the idea together.</h2>
          <p>We pitched three. KB picked one, and we worked with them on what we actually wanted to film.</p>
          <ul>
            {ideas.map((i) => (
              <li key={i.name} className={i.picked ? 'picked' : undefined}>
                <h3>{i.name}</h3>
                <p>“{i.line}”</p>
                {i.picked && <strong>KB’s pick</strong>}
              </li>
            ))}
          </ul>
        </section>

        <section className="boards">
          <h2>Then we storyboarded the whole thing.</h2>
          <p>We knew which show home we were going to shoot in. So we took the builder’s photos of it, staged the rooms with AI and recreated the shots we were going to take. KB could see what their commercial would look like and approve it before we filmed it.</p>
          <h2>KB brought in the models. We filmed it.</h2>
          <div className="pair heads" aria-hidden="true"><b>What KB approved</b><b>What we filmed</b></div>
          <ol>
            {shots.map((s) => (
              <li className="pair" key={s.n}>
                <img src={`/work/kb/board-${s.n}.webp`} alt={`Storyboard, shot ${s.n}`} loading="lazy" />
                <div className="shot"><Clip name={`kb-${s.n}`} label={`The finished shot ${s.n}`} /></div>
                <p><b>Shot {s.n}</b> {s.note}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact">
          <h2>Want to see yours before we film it?</h2>
          <div className="ways"><a className="btn" href={BOOK}>Book a call</a><a href="https://www.kbheating.com">Visit KB Heating</a></div>
        </section>
      </main>
      <Foot />
      <Mustache />
    </div>
  )
}
