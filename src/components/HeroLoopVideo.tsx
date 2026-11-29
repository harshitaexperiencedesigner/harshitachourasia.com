"use client"
import { useEffect, useRef, useState } from "react"

/** Looping background video: plays only on screen, fades in when ready, soft oval edge fade. */
export default function HeroLoopVideo({ src, edgeFade = 30, focus = "50% 45%" }: { src: string; edgeFade?: number; focus?: string }) {
    const ref = useRef<HTMLVideoElement>(null)
    const root = useRef<HTMLDivElement>(null)
    const [ready, setReady] = useState(false)
    const [still, setStill] = useState(false)
    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        setStill(mq.matches || !!(navigator as any).connection?.saveData)
    }, [])
    useEffect(() => {
        const el = root.current
        const v = ref.current
        if (!el || !v) return
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !document.hidden) v.play().catch(() => {})
            else v.pause()
        }, { threshold: 0.05 })
        io.observe(el)
        return () => io.disconnect()
    }, [still])
    const mask = `radial-gradient(ellipse 50% 50% at 50% 50%, #000 ${100 - edgeFade}%, transparent 100%)`
    return (
        <div ref={root} style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", WebkitMaskImage: mask, maskImage: mask }}>
            {!still && (
                <video
                    ref={ref}
                    src={src}
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="auto"
                    aria-hidden="true"
                    disablePictureInPicture
                    onCanPlay={() => setReady(true)}
                    onPlaying={() => setReady(true)}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: focus, opacity: ready ? 1 : 0, transition: "opacity .8s ease" }}
                />
            )}
        </div>
    )
}
