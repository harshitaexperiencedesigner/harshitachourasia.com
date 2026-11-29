import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Endless showreel of achievement images. Add images in the panel; the strip loops seamlessly.
interface Props { images: any[]; captions: string[]; height: number; gap: number; radius: number; speed: number; reverse: boolean; pauseOnHover: boolean; fadeEdges: boolean; mono: boolean; style?: React.CSSProperties }

/** @framerSupportedLayoutWidth any-prefer-fixed  @framerSupportedLayoutHeight auto */
export default function AchievementReel(p: Props) {
    const { images = [], captions = [], height, gap, radius, speed, reverse, pauseOnHover, fadeEdges, mono, style } = p
    const live = RenderTarget.current() === RenderTarget.preview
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
                <img src={s} alt={captions[i % Math.max(1, srcs.length)] || "Achievement"} draggable={false}
                    style={{ height, width: "auto", display: "block", borderRadius: radius, objectFit: "cover", filter: mono ? "grayscale(1) contrast(1.05)" : undefined, transition: "filter .5s ease, transform .5s ease" }}
                    onMouseEnter={(e) => { if (mono) e.currentTarget.style.filter = "none"; e.currentTarget.style.transform = "scale(1.02)" }}
                    onMouseLeave={(e) => { if (mono) e.currentTarget.style.filter = "grayscale(1) contrast(1.05)"; e.currentTarget.style.transform = "none" }} />
            ) : (
                <div style={{ height, width: Math.round(height * 1.4), borderRadius: radius, border: "1px dashed rgba(232,240,247,0.25)", display: "grid", placeItems: "center", color: "rgba(232,240,247,0.45)", font: "13px/1.4 sans-serif" }}>Add image</div>
            )}
            {s && captions[i % Math.max(1, srcs.length)] ? <figcaption style={{ font: "400 13px/1.4 'BDO Grotesk', sans-serif", letterSpacing: "0.02em", color: "rgba(232,240,247,0.55)" }}>{captions[i % srcs.length]}</figcaption> : null}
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

AchievementReel.defaultProps = { images: [], captions: [], height: 280, gap: 20, radius: 6, speed: 40, reverse: false, pauseOnHover: true, fadeEdges: true, mono: false }

addPropertyControls(AchievementReel, {
    images: { type: ControlType.Array, title: "Images", control: { type: ControlType.ResponsiveImage } },
    captions: { type: ControlType.Array, title: "Captions", control: { type: ControlType.String, placeholder: "e.g. Appnova 2026, 2nd place" } },
    height: { type: ControlType.Number, title: "Height", min: 80, max: 600, unit: "px", defaultValue: 280 },
    gap: { type: ControlType.Number, title: "Gap", min: 0, max: 80, unit: "px", defaultValue: 20 },
    radius: { type: ControlType.Number, title: "Radius", min: 0, max: 40, unit: "px", defaultValue: 6 },
    speed: { type: ControlType.Number, title: "Speed", min: 5, max: 200, unit: "px/s", defaultValue: 40 },
    reverse: { type: ControlType.Boolean, title: "Direction", enabledTitle: "Right", disabledTitle: "Left", defaultValue: false },
    pauseOnHover: { type: ControlType.Boolean, title: "Pause on Hover", defaultValue: true },
    fadeEdges: { type: ControlType.Boolean, title: "Fade Edges", defaultValue: true },
    mono: { type: ControlType.Boolean, title: "Mono until Hover", defaultValue: false },
})
