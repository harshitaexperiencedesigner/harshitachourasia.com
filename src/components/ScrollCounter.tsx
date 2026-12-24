"use client"
import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

// Live "01 / 04" counter: follows whichever project card is nearest the middle of the screen.
interface Props { total: number; linkMatch: string; fontSize: number; color: string; muted: string; weight: number; style?: React.CSSProperties }
const pad = (n: number) => String(n).padStart(2, "0")

/** @framerSupportedLayoutWidth auto  @framerSupportedLayoutHeight auto */
function ScrollCounterInner({ total, linkMatch, fontSize, color, muted, weight, style }: Props) {
    const ref = useRef<HTMLDivElement>(null)
    const [idx, setIdx] = useState(1)
    const [count, setCount] = useState(total)
    const [dir, setDir] = useState(1)
    const live = true
    useEffect(() => {
        if (!live || !ref.current) return
        // the section that holds this counter
        let sec: HTMLElement | null = ref.current
        while (sec && sec.parentElement && sec.getBoundingClientRect().height < window.innerHeight * 1.5) sec = sec.parentElement
        let raf = 0
        const cards = () => {
            const seen = new Set<string>(); const out: HTMLElement[] = []
            sec?.querySelectorAll<HTMLAnchorElement>("a[href*='" + linkMatch + "']").forEach(a => {
                const r = a.getBoundingClientRect(); const href = a.getAttribute("href") || ""
                if (r.height > 120 && !seen.has(href)) { seen.add(href); out.push(a) }
            })
            return out
        }
        const update = () => {
            raf = 0
            const list = cards(); if (!list.length) return
            const mid = window.innerHeight / 2
            // cards stack (sticky), so the current one is the last card whose top has reached the middle of the screen
            let best = 0
            list.forEach((el, i) => { const r = el.getBoundingClientRect(); if (r.top <= mid) best = i })
            setCount(list.length > 1 ? list.length : total)
            setIdx(prev => { const n = best + 1; if (n !== prev) setDir(n > prev ? 1 : -1); return n })
        }
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
        update()
        window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll)
        return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf) }
    }, [live, linkMatch, total])

    const base: React.CSSProperties = { fontFamily: "'Urbanist Variable', 'Inter Variable', sans-serif", fontSize, lineHeight: 1, fontWeight: weight, fontVariationSettings: `"wght" ${weight}`, letterSpacing: "-0.02em" }
    return (
        <div ref={ref} style={{ ...style, ...base, display: "flex", alignItems: "baseline", gap: "0.18em", color }}>
            <span style={{ position: "relative", display: "inline-block", overflow: "hidden", height: "1.05em", minWidth: "1.15em" }}>
                <AnimatePresence initial={false} custom={dir}>
                    <motion.span key={idx} custom={dir}
                        initial={{ y: dir > 0 ? "100%" : "-100%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: dir > 0 ? "-100%" : "100%", opacity: 0 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        style={{ position: "absolute", left: 0, top: 0, display: "inline-block" }}>{pad(idx)}</motion.span>
                </AnimatePresence>
                <span style={{ visibility: "hidden" }}>{pad(idx)}</span>
            </span>
            <span style={{ color: muted }}>/</span>
            <span style={{ color: muted }}>{pad(count)}</span>
        </div>
    )
}


const DEFAULTS = { total: 4, linkMatch: "/work/portfolio/", fontSize: 56, color: "#E8F0F7", muted: "rgba(232,240,247,0.45)", weight: 300 }

export default function ScrollCounter(props: Partial<Props>) {
    return <ScrollCounterInner {...(DEFAULTS as Props)} {...(props as Props)} />
}
