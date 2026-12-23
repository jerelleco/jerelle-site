'use client'

import { useEffect, useRef, useState } from 'react'
import { heroShots } from '@/content/projects'

const names = [...new Set(heroShots)]

export default function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null)
  const [shot, setShot] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = video.current!
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {})
    let raf = 0
    const tick = () => {
      if (v.duration) setShot(Math.min(heroShots.length - 1, Math.floor((v.currentTime / v.duration) * heroShots.length)))
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <>
      <video ref={video} className="hero-film" muted loop playsInline preload="metadata" poster="/video/hero.webp" aria-hidden="true"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src="/video/hero-phone.mp4" media="(max-width: 699px)" type="video/mp4" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="slate">
        <ul aria-label="Clients in this film">
          {names.map((n) => <li key={n} className={n === heroShots[shot] ? 'on' : ''}>{n}</li>)}
        </ul>
        <button type="button" onClick={() => (playing ? video.current!.pause() : video.current!.play())}>{playing ? 'Pause' : 'Play'}</button>
      </div>
    </>
  )
}
