'use client'

import { useState } from 'react'
import Clip from './Clip'

// The silent loop, until someone asks for the whole film with sound.
// While it plays the mustache steps aside: he would cover the volume and full screen buttons.
const playing = (on: boolean) => document.documentElement.toggleAttribute('data-film', on)

export default function Film({ name, film, label }: { name: string; film: string; label: string }) {
  const [open, setOpen] = useState(false)
  if (open) return <video src={`/video/${film}.mp4`} poster={`/video/${name}.webp`} controls autoPlay playsInline aria-label={label} onPlay={() => playing(true)} onPause={() => playing(false)} ref={(v) => { v?.focus(); return () => { playing(false) } }} />
  return (
    <>
      <Clip name={name} label={label} />
      <button className="btn watch" onClick={() => setOpen(true)} aria-label={`Watch the full film with sound. ${label}`}>Watch the full film</button>
    </>
  )
}
