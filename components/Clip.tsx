'use client'

import { useEffect, useRef } from 'react'

// A silent loop that only downloads and plays while it is on screen.
export default function Clip({ name, label }: { name: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { rootMargin: '100px' })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} src={`/video/${name}.mp4`} poster={`/video/${name}.webp`} muted loop playsInline preload="none" aria-label={label} aria-hidden={label ? undefined : true} />
}
