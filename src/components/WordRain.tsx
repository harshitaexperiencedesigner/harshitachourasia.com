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

const COL = 15 // column spacing in CSS px (dense, like classic digital rain)
const SIZE = 15 // VT323 pixel font size in CSS px
const STEP = 14 // vertical distance between stacked letters
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#%&*+=<>/"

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
        let cols = 0
        let rows = 0
        let drops: Drop[] = []
        // faint static field of glyphs behind the rain, drawn once and lightly "flickered"
        const field = document.createElement("canvas")
        const fctx = field.getContext("2d")!
        const font = `${SIZE}px "VT323", ui-monospace, monospace`
        const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        const pick = () => words[Math.floor(Math.random() * words.length)]
        const newDrop = (x: number, fresh: boolean): Drop => {
            const word = pick()
            return {
                x,
                y: fresh ? Math.random() * (H + word.length * STEP) : -Math.random() * H * 0.6,
                speed: 1.1 + Math.random() * 1.5, // CSS px per frame at ~30fps
                word,
            }
        }

        const drawCell = (c: number, r: number) => {
            const x = c * COL + COL / 2
            const y = (r + 1) * STEP
            fctx.clearRect(c * COL, r * STEP + 1, COL, STEP)
            fctx.fillStyle = `rgba(120,165,225,${(0.05 + Math.random() * 0.06).toFixed(3)})`
            fctx.fillText(glyph(), x, y)
        }

        const resize = () => {
            const r = canvas.getBoundingClientRect()
            dpr = Math.min(2, window.devicePixelRatio || 1)
            W = Math.max(1, r.width)
            H = Math.max(1, r.height)
            canvas.width = Math.round(W * dpr)
            canvas.height = Math.round(H * dpr)
            field.width = canvas.width
            field.height = canvas.height
            cols = Math.ceil(W / COL)
            rows = Math.ceil(H / STEP)
            fctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            fctx.font = font
            fctx.textAlign = "center"
            fctx.textBaseline = "bottom"
            fctx.clearRect(0, 0, W, H)
            for (let c = 0; c < cols; c++) for (let rr = 0; rr < rows; rr++) if (Math.random() < 0.7) drawCell(c, rr)
            drops = []
            for (let c = 0; c < cols; c++) {
                if (Math.random() < 0.55) drops.push(newDrop(c * COL + COL / 2, true))
            }
        }

        const draw = () => {
            ctx.setTransform(1, 0, 0, 1, 0, 0)
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            ctx.drawImage(field, 0, 0)
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.font = font
            ctx.textAlign = "center"
            ctx.textBaseline = "bottom"
            for (const d of drops) {
                // letters stack top-to-bottom so the word reads downwards; the falling head leads with a soft glow
                const n = d.word.length
                for (let i = 0; i < n; i++) {
                    const yy = d.y - (n - 1 - i) * STEP
                    if (yy < 0 || yy > H + STEP) continue
                    const t = (i + 1) / n
                    const head = i === n - 1
                    ctx.fillStyle = head ? "rgba(225,238,255,0.6)" : `rgba(130,180,245,${(0.08 + t * 0.32).toFixed(3)})`
                    ctx.shadowBlur = head ? 10 : 0
                    ctx.shadowColor = "rgba(150,200,255,0.6)"
                    const ch = !head && Math.random() < 0.002 ? glyph() : d.word[i]
                    ctx.fillText(ch, d.x, yy)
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
            // flicker a handful of background glyphs each frame
            for (let k = 0; k < Math.ceil(cols * rows * 0.004); k++) drawCell(Math.floor(Math.random() * cols), Math.floor(Math.random() * rows))
            draw()
        }

        const start = () => {
            resize()
            draw()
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
        document.fonts?.load(font).then(start)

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
