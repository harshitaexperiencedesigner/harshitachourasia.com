import type { Img } from "@/content/projects"
import Reveal from "./Reveal"
import MacbookScroll from "./MacbookScroll"

const cropStyle = (c: NonNullable<Img["crop"]>, src: string) => {
    const x0 = c.x0 ?? 0
    const cw = (c.x1 ?? c.w) - x0
    const ch = c.y1 - c.y0
    return {
        aspectRatio: `${cw} / ${ch}`,
        backgroundImage: `url(${src})`,
        backgroundSize: `${((c.w / cw) * 100).toFixed(3)}% auto`,
        backgroundPosition: `${c.w === cw ? 0 : ((x0 / (c.w - cw)) * 100).toFixed(3)}% ${((c.y0 / Math.max(1, c.h - ch)) * 100).toFixed(3)}%`,
    }
}

const splitBlocks = (html: string) => html.match(/<(p|ul|ol)>[\s\S]*?<\/\1>/g) || [html]

/** Case-study text where each paragraph is followed by its own research, wireframe or prototype images. */
export default function RichWithFigures({ html, figures = {}, layout = "below" }: { html: string; figures?: Record<number, Img[]>; layout?: "below" | "side" }) {
    return (
        <div className={"cs-flow" + (layout === "side" ? " side" : "")}>
            {splitBlocks(html).map((b, i) => (
                <div key={i} className="cs-step">
                    <div className="rich body-1" dangerouslySetInnerHTML={{ __html: b }} />
                    {(figures[i] || []).length > 0 && (
                    <div className="cs-figs">
                    {(figures[i] || []).map((f) => (
                        <Reveal as="span" className={"cs-figure" + (f.half ? " half" : "")} key={f.src + (f.crop ? f.crop.y0 : "")}>
                            {f.device === "macbook" ? (
                                <MacbookScroll src={f.src} alt={f.alt} />
                            ) : f.html ? (
                                <div className="cs-graphic" dangerouslySetInnerHTML={{ __html: f.html }} />
                            ) : (
                            <a href={f.src} target="_blank" rel="noopener" aria-label={`Open full size: ${f.alt}`}>
                                {f.crop ? (
                                    <span
                                        className="cs-crop"
                                        role="img"
                                        aria-label={f.alt}
                                        style={{
                                            ...cropStyle(f.crop, f.src),
                                        }}
                                    />
                                ) : (
                                    <img src={f.src} alt={f.alt} loading="lazy" />
                                )}
                            </a>
                            )}
                            <span className="caption body-2">{f.alt}</span>
                        </Reveal>
                    ))}
                    </div>
                    )}
                </div>
            ))}
        </div>
    )
}
