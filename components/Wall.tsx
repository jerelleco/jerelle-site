import Link from 'next/link'
import Clip from './Clip'
import Film from './Film'
import type { Project } from '@/content/projects'

export default function Wall({ rows }: { rows: Project[][] }) {
  return rows.map((row, i) => (
    <div className="row" key={i}>
      {row.map((p) => (
        <figure className="tile" key={p.name} style={{ '--r': p.ratio } as React.CSSProperties}>
          <div className="shot">{p.video && p.film ? <Film name={p.video} film={p.film} label={`${p.name}: ${p.kind}`} /> : p.video ? <Clip name={p.video} label={`${p.name}: ${p.kind}`} /> : <img src={`/work/${p.image}.webp`} alt={`${p.name}: ${p.kind}`} loading="lazy" />}</div>
          <figcaption><b>{p.name}</b><span>{p.kind}</span>{p.page && <Link href={p.page}>See how we made it</Link>}</figcaption>
        </figure>
      ))}
    </div>
  ))
}
