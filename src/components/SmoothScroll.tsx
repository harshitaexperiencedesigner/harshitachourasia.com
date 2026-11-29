"use client"
import Lenis from "lenis"
import { useEffect } from "react"
import { usePathname } from "next/navigation"

/** Smooth, slightly eased scrolling like the Framer site ("intensity 20"). */
export default function SmoothScroll() {
    const path = usePathname()
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: true })
        let raf = 0
        const loop = (t: number) => {
            lenis.raf(t)
            raf = requestAnimationFrame(loop)
        }
        raf = requestAnimationFrame(loop)
        ;(window as any).__lenis = lenis
        return () => {
            cancelAnimationFrame(raf)
            lenis.destroy()
        }
    }, [])
    useEffect(() => {
        const l = (window as any).__lenis
        if (l) l.scrollTo(0, { immediate: true })
        else window.scrollTo(0, 0)
    }, [path])
    return null
}
