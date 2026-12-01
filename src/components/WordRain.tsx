"use client"
import { useEffect, useRef } from "react"

/** Words that describe Harshita, falling as pixel "digital rain" behind hero sections. */
export const QUALITIES = [
    "EMPATHETIC", "PERSPICACIOUS", "METICULOUS", "INQUISITIVE", "SAGACIOUS", "DISCERNING",
    "INGENIOUS", "TENACIOUS", "ARTICULATE", "JUDICIOUS", "INTUITIVE", "RESOURCEFUL",
    "CONSCIENTIOUS", "IMAGINATIVE", "ASTUTE", "PERCEPTIVE", "LUCID", "VERSATILE",
    "METHODICAL", "INVENTIVE", "PRAGMATIC", "PERSEVERANT", "DILIGENT", "ERUDITE",
    "COLLABORATIVE", "VISIONARY", "ADAPTABLE", "CURIOUS", "THOUGHTFUL", "INDEFATIGABLE",
]

type Drop = { x: number; y: number; speed: number; word: string; len: number }

const COL = 26 // column spacing in CSS px
const SIZE = 12 // font size in CSS px
const TRACK = 3 // extra letter spacing in CSS px

export default function WordRain({
    words = QUALITIES,
    opacity = 0.8,
    className = "",
}: {
    words?: string[]
    opacity?: number
    className?: string
}) {
    const ref = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = ref.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

        let W = 0
        let H = 0
        let dpr = 1
        let drops: Drop[] = []
        const font = `300 ${SIZE}px "Inter Variable", "Inter", system-ui, sans-serif`
        const widths = new Map<string, number[]>()
        const charWidths = (w: string) => {
            let cw = widths.get(w)
            if (!cw) {
                ctx.font = font
                cw = [...w].map((ch) => ctx.measureText(ch).width + TRACK)
                widths.set(w, cw)
            }
            return cw
        }
        const pick = () => words[Math.floor(Math.random() * words.length)]
        const newDrop = (x: number, fresh: boolean): Drop => {
            const word = pick()
            const len = charWidths(word).reduce((a, b) => a + b, 0)
            return {
                x,
                y: fresh ? Math.random() * (H + len) : -Math.random() * H * 0.3,
                speed: 0.6 + Math.random() * 1.1, // CSS px per frame (~30fps)
                word,
                len,
            }
        }

        const resize = () => {
            const r = canvas.getBoundingClientRect()
            dpr = Math.min(2, window.devicePixelRatio || 1)
            W = Math.max(1, r.width)
            H = Math.max(1, r.height)
            canvas.width = Math.round(W * dpr)
            canvas.height = Math.round(H * dpr)
            widths.clear()
            const cols = Math.floor(W / COL)
            drops = []
            for (let c = 0; c < cols; c++) {
                if (Math.random() < 0.7) drops.push(newDrop(c * COL + COL / 2, true))
            }
        }

        const draw = () => {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.clearRect(0, 0, W, H)
            ctx.font = font
            ctx.textBaseline = "middle"
            for (const d of drops) {
                // the word runs top-to-bottom like a book spine; its bottom end (the head) is brightest
                const cw = charWidths(d.word)
                ctx.save()
                ctx.translate(d.x, d.y - d.len)
                ctx.rotate(Math.PI / 2)
                let off = 0
                for (let i = 0; i < d.word.length; i++) {
                    const t = (i + 1) / d.word.length
                    const head = i === d.word.length - 1
                    ctx.fillStyle = head ? "rgba(255,255,255,0.95)" : `rgba(170,200,235,${(0.2 + t * 0.7).toFixed(3)})`
                    const ch = !head && Math.random() < 0.006 ? String.fromCharCode(65 + Math.floor(Math.random() * 26)) : d.word[i]
                    ctx.fillText(ch, off, 0)
                    off += cw[i]
                }
                ctx.restore()
            }
        }

        const step = () => {
            for (let k = 0; k < drops.length; k++) {
                const d = drops[k]
                d.y += d.speed
                if (d.y - d.len > H) drops[k] = newDrop(d.x, false)
            }
            draw()
        }

        const start = () => {
            resize()
            if (reduce) draw()
        }
        start()
        let raf = 0
        let visible = true
        let last = 0
        const loop = (t: number) => {
            raf = requestAnimationFrame(loop)
            if (!visible || document.hidden) return
            if (t - last < 33) return
            last = t
            step()
        }
        if (!reduce) raf = requestAnimationFrame(loop)
        // re-measure once the web font has loaded
        document.fonts?.ready.then(start)

        const ro = new ResizeObserver(start)
        ro.observe(canvas)
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
        io.observe(canvas)
        return () => {
            cancelAnimationFrame(raf)
            ro.disconnect()
            io.disconnect()
        }
    }, [words])

    return <canvas ref={ref} className={"word-rain " + className} style={{ opacity }} aria-hidden="true" />
}
