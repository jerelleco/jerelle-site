import '@/app/site.css'
import Clip from './Clip'
import Foot from './Foot'
import Mustache from './Mustache'
import Top from './Top'
import Wall from './Wall'
import Ways from './Ways'
import { wall, type Project } from '@/content/projects'
import type { ServicePage } from '@/content/pages'
import { getServices } from '@/lib/content'

export default function Service({ page }: { page: ServicePage }) {
  const service = getServices().find((s) => s.id === page.service)!
  const work = page.work.map((name) => wall.flat().find((p) => p.name === name)!)
  const rows: Project[][] = []
  for (let i = 0; i < work.length; i += 2) rows.push(work.slice(i, i + 2))
  return (
    <div className="j">
      <Top />
      <main>
        <section className="hero sub"><Clip name={page.clip} /><div className="hero-words"><h1>{page.h1}</h1><p>{page.intro}</p></div></section>
        <section className="stories">
          <h2>{page.heading}</h2>
          <ul>{page.kinds.map((k) => <li key={k.name}><h3>{k.name}</h3><p>{k.line}</p></li>)}</ul>
        </section>
        <section className={work.length === 1 ? 'work one' : 'work'}><h2>Some we’ve done</h2><Wall rows={rows} /></section>
        <section className="contact"><h2>{service.price.replace('Starting at', 'From')}</h2><p>Tell us what you’re trying to fix. We’ll tell you honestly if we can help.</p><Ways /></section>
      </main>
      <Foot />
      <Mustache />
    </div>
  )
}
