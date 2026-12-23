'use client'

import { useEffect, useRef, useState } from 'react'

const KEY = 'mustache'
const LINES: Record<string, [clip: string, line: string]> = {
  work: ['slate', 'No stock footage. No templated garbage.'],
  services: ['crunch', "(It's pretty straightforward, actually)"],
  people: ['heart', ''],
  contact: ['beckon', 'No weird sales tactics. Just a conversation.'],
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Mustache() {
  const stage = useRef<HTMLButtonElement>(null)
  const [shown, setShown] = useState<boolean | null>(null) // null until we know what this visitor chose
  const [live, setLive] = useState(false)
  const [line, setLine] = useState('')

  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem(KEY) } catch { /* private window: he just shows up */ }
    setShown(saved !== 'off')
  }, [])

  const choose = (on: boolean) => {
    setShown(on)
    try { localStorage.setItem(KEY, on ? 'on' : 'off') } catch { /* not remembered in a private window */ }
  }

  useEffect(() => {
    if (!shown) return
    let buddy: any, gone = false, timer = 0
    const says = (clip: string, text: string) => {
      if (buddy && !buddy.busy) buddy.play(clip, { force: true })
      setLine(text); clearTimeout(timer); timer = window.setTimeout(() => setLine(''), 5000)
    }
    const io = new IntersectionObserver((all) => all.forEach((e) => { const s = LINES[e.target.id]; if (e.isIntersecting && s) says(...s) }), { rootMargin: '-45% 0px -45% 0px' })
    document.querySelectorAll('section[id]').forEach((s) => io.observe(s))

    const wake = async () => {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator as any).connection?.saveData
      if (calm) return
      try {
        const url = '/mascot/buddy.js'
        const b = await (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url)).createBuddy()
        if (gone || !stage.current) return
        buddy = b; b.start(); b.hands(stage.current); b.mount(stage.current); setLive(true)
        b.life.sights = () => document.querySelectorAll('.tile, .price, .person')
        setTimeout(() => b.greet(), 500)
        stage.current.onclick = () => { if (!b.busy) { b.life.did('tap'); b.play(['tickle', 'fiveup', 'happy', 'surprised'][Math.floor(Math.random() * 4)], { force: true }) } }
      } catch (e) { console.log('mustache stays a picture:', e) }
    }
    const later = () => { timer = window.setTimeout(wake, 1200) }
    if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true })
    return () => { gone = true; clearTimeout(timer); removeEventListener('load', later); io.disconnect(); buddy?.stop(); buddy?.canvas.remove(); setLive(false) }
  }, [shown])

  if (shown === null) return null
  if (!shown) return <button type="button" className="mo-back" onClick={() => choose(true)}>Bring back the mustache</button>
  return (
    <aside className="mo" aria-label="Mustache helper">
      {line && <p className="mo-line" role="status">{line}</p>}
      <button ref={stage} type="button" className="mo-stage" aria-label="Say hi to the mustache">
        {!live && <img src="/mascot/happy.webp" alt="" />}
      </button>
      <button type="button" className="mo-hide" onClick={() => choose(false)}>Hide</button>
    </aside>
  )
}
