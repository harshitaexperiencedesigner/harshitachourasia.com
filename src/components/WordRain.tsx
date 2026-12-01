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

type Drop = { x: number; y: number; speed: number; word: string; trail: number; next: number }

const PIXEL = 2 // each canvas pixel is drawn as a 2×2 block → the pixel-rain look
const CELL = 9 // character cell in canvas pixels (≈ 18px on screen)

export default function WordRain({
    words = QUALITIES,
    opacity = 0.55,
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
        let drops: Drop[] = []
        const pick = () => words[Math.floor(Math.random() * words.length)]
        const newDrop = (x: number, fresh: boolean): Drop => {
            const word = pick()
            return {
                x,
                y: fresh ? Math.random() * (H + word.length * CELL) : -Math.random() * H * 0.25,
                speed: 0.7 + Math.random() * 1.3, // canvas px per frame
                word,
                trail: word.length,
                next: 0,
            }
        }

        const resize = () => {
            const r = canvas.getBoundingClientRect()
            W = Math.max(1, Math.round(r.width / PIXEL))
            H = Math.max(1, Math.round(r.height / PIXEL))
            canvas.width = W
            canvas.height = H
            ctx.font = `${CELL - 2}px ui-monospace, Menlo, Consolas, monospace`
            ctx.textAlign = "center"
            ctx.textBaseline = "top"
            const cols = Math.floor(W / CELL)
            drops = []
            for (let c = 0; c < cols; c++) {
                // leave some columns empty so it breathes
                if (Math.random() < 0.8) drops.push(newDrop(c * CELL + CELL / 2, true))
            }
        }

        const draw = () => {
            ctx.clearRect(0, 0, W, H)
            for (const d of drops) {
                const head = Math.floor(d.y / CELL)
                // the word reads top-to-bottom; the head letter is brightest
                for (let i = 0; i < d.trail; i++) {
                    const row = head - i
                    const letterIndex = d.word.length - 1 - i
                    const yy = row * CELL
                    if (yy < -CELL || yy > H) continue
                    const a = i === 0 ? 1 : Math.max(0.12, 0.85 - (i / d.trail) * 0.75)
                    ctx.fillStyle = i === 0 ? `rgba(255,255,255,${a})` : `rgba(140,180,230,${a})`
                    // occasional glitch: a random letter flickers in
                    const ch = Math.random() < 0.015 ? String.fromCharCode(65 + Math.floor(Math.random() * 26)) : d.word[letterIndex]
                    ctx.fillText(ch, d.x, yy)
                }
            }
        }

        const step = () => {
            for (let k = 0; k < drops.length; k++) {
                const d = drops[k]
                d.y += d.speed
                if (d.y - d.trail * CELL > H) drops[k] = newDrop(d.x, false)
            }
            draw()
        }

        resize()
        let raf = 0
        let visible = true
        let last = 0
        const loop = (t: number) => {
            raf = requestAnimationFrame(loop)
            if (!visible || document.hidden) return
            if (t - last < 33) return // ~30fps is plenty for rain
            last = t
            step()
        }
        if (reduce) {
            // one still frame, spread across the screen
            drops.forEach((d) => (d.y = Math.random() * H))
            draw()
        } else {
            raf = requestAnimationFrame(loop)
        }

        const ro = new ResizeObserver(() => {
            resize()
            if (reduce) {
                drops.forEach((d) => (d.y = Math.random() * H))
                draw()
            }
        })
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
