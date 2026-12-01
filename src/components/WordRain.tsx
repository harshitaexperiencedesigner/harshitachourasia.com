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

type Drop = { x: number; y: number; speed: number; word: string }

const COL = 22 // column spacing in CSS px
const SIZE = 18 // VT323 pixel font size in CSS px
const STEP = 15 // vertical distance between stacked letters

export default function WordRain({
    words = QUALITIES,
    opacity = 1,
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
        const font = `${SIZE}px "VT323", ui-monospace, monospace`
        const pick = () => words[Math.floor(Math.random() * words.length)]
        const newDrop = (x: number, fresh: boolean): Drop => {
            const word = pick()
            return {
                x,
                y: fresh ? Math.random() * (H + word.length * STEP) : -Math.random() * H * 0.5,
                speed: 1.2 + Math.random() * 1.4, // CSS px per frame at ~30fps → calm, steady rain
                word,
            }
        }

        const resize = () => {
            const r = canvas.getBoundingClientRect()
            dpr = Math.min(2, window.devicePixelRatio || 1)
            W = Math.max(1, r.width)
            H = Math.max(1, r.height)
            canvas.width = Math.round(W * dpr)
            canvas.height = Math.round(H * dpr)
            const cols = Math.floor(W / COL)
            drops = []
            for (let c = 0; c < cols; c++) {
                if (Math.random() < 0.9) drops.push(newDrop(c * COL + COL / 2, true))
            }
        }

        const draw = () => {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.clearRect(0, 0, W, H)
            ctx.font = font
            ctx.textAlign = "center"
            ctx.textBaseline = "bottom"
            for (const d of drops) {
                // letters stack top-to-bottom so the word reads downwards; the falling head (last letter) glows
                const n = d.word.length
                for (let i = 0; i < n; i++) {
                    const yy = d.y - (n - 1 - i) * STEP
                    if (yy < 0 || yy > H + STEP) continue
                    const t = (i + 1) / n
                    const head = i === n - 1
                    // trail stays quiet; only the falling head letter is bright, with a soft glow
                    ctx.fillStyle = head ? "rgba(225,238,255,0.55)" : `rgba(150,190,240,${(0.05 + t * 0.22).toFixed(3)})`
                    ctx.shadowBlur = head ? 10 : 0
                    ctx.shadowColor = "rgba(150,200,255,0.55)"
                    const ch = !head && Math.random() < 0.002 ? String.fromCharCode(65 + Math.floor(Math.random() * 26)) : d.word[i]
                    ctx.fillText(ch, d.x, yy)
                }
                // shooting-star spark: a tiny glowing pixel leading each word
                const sy = d.y + 5
                if (sy > 0 && sy < H) {
                    ctx.shadowBlur = 12
                    ctx.shadowColor = "rgba(160,210,255,0.8)"
                    ctx.fillStyle = "rgba(235,245,255,0.7)"
                    ctx.fillRect(Math.round(d.x - 1), Math.round(sy), 2, 2)
                }
                ctx.shadowBlur = 0
            }
        }

        const step = () => {
            for (let k = 0; k < drops.length; k++) {
                const d = drops[k]
                d.y += d.speed
                if (d.y - d.word.length * STEP > H) drops[k] = newDrop(d.x, false)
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
        document.fonts?.load(font).then(() => reduce && draw())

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
