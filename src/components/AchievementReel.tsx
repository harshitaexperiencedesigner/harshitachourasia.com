"use client"
import * as React from "react"

// Endless showreel of achievement images. Add images in the panel; the strip loops seamlessly.
interface Props { images: any[]; captions: string[]; height: number; gap: number; radius: number; speed: number; reverse: boolean; pauseOnHover: boolean; fadeEdges: boolean; mono: boolean; style?: React.CSSProperties }

/** @framerSupportedLayoutWidth any-prefer-fixed  @framerSupportedLayoutHeight auto */
function AchievementReelInner(p: Props) {
    const { images = [], captions = [], height, gap, radius, speed, reverse, pauseOnHover, fadeEdges, mono, style } = p
    const live = true
    const [paused, setPaused] = React.useState(false)
    const id = React.useId().replace(/:/g, "")
    const srcs = images.map((im: any) => (typeof im === "string" ? im : im?.src)).filter(Boolean)
    const items = srcs.length ? srcs : [null, null, null, null, null]
    // repeat so one copy is always wider than the screen, then render twice for a seamless loop
    const reps = Math.max(1, Math.ceil(8 / items.length))
    const seq = Array.from({ length: reps }).flatMap(() => items)
    const duration = Math.max(8, seq.length * (height * 1.3 + gap) / Math.max(5, speed))
    const mask = fadeEdges ? "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)" : undefined
    const Tile = ({ s, i }: { s: string | null; i: number }) => (
        <figure style={{ margin: 0, flex: "0 0 auto", display: "flex", flexDirection: "column", gap: 10 }}>
            {s ? (
                <div style={{ position: "relative", height, borderRadius: radius, overflow: "hidden" }}
                    onMouseEnter={(e) => { const im = e.currentTarget.firstChild as HTMLElement; if (mono) im.style.filter = "none"; im.style.transform = "scale(1.03)" }}
                    onMouseLeave={(e) => { const im = e.currentTarget.firstChild as HTMLElement; if (mono) im.style.filter = "grayscale(1) contrast(1.05)"; im.style.transform = "none" }}>
                    <img src={s} alt={captions[i % Math.max(1, srcs.length)] || "Achievement"} draggable={false} loading="lazy"
                        style={{ height, width: "auto", display: "block", objectFit: "cover", filter: mono ? "grayscale(1) contrast(1.05)" : undefined, transition: "filter .5s ease, transform .6s ease" }} />
                    {captions[i % Math.max(1, srcs.length)] ? (
                        <figcaption style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "48px 16px 14px", background: "linear-gradient(to top, rgba(7,14,30,0.85), rgba(7,14,30,0))", font: "500 14px/1.3 'Urbanist Variable', 'Inter Variable', sans-serif", letterSpacing: "0.01em", color: "#e8f0f7" }}>
                            {captions[i % srcs.length]}
                        </figcaption>
                    ) : null}
                </div>
            ) : (
                <div style={{ height, width: Math.round(height * 1.4), borderRadius: radius, border: "1px dashed rgba(232,240,247,0.25)", display: "grid", placeItems: "center", color: "rgba(232,240,247,0.45)", font: "13px/1.4 sans-serif" }}>Add image</div>
            )}
        </figure>
    )
    const strip = (k: string) => (
        <div key={k} style={{ display: "flex", gap, paddingRight: gap, flex: "0 0 auto" }}>
            {seq.map((s, i) => <Tile key={k + i} s={s} i={i} />)}
        </div>
    )
    return (
        <div style={{ ...style, width: "100%", overflow: "hidden", WebkitMaskImage: mask, maskImage: mask }}
            onMouseEnter={() => pauseOnHover && setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <style>{`@keyframes reel${id} { from { transform: translate3d(0,0,0) } to { transform: translate3d(-50%,0,0) } }
@media (prefers-reduced-motion: reduce) { .reel${id} { animation-duration: ${duration * 3}s !important } }`}</style>
            <div className={"reel" + id} style={{ display: "flex", width: "max-content", animation: live ? `reel${id} ${duration}s linear infinite` : undefined, animationDirection: reverse ? "reverse" : "normal", animationPlayState: paused ? "paused" : "running", willChange: "transform" }}>
                {strip("a")}{strip("b")}
            </div>
        </div>
    )
}


const DEFAULTS = { images: [], captions: [], height: 280, gap: 20, radius: 6, speed: 40, reverse: false, pauseOnHover: true, fadeEdges: true, mono: false }

export default function AchievementReel(props: Partial<Props>) {
    return <AchievementReelInner {...(DEFAULTS as Props)} {...(props as Props)} />
}
