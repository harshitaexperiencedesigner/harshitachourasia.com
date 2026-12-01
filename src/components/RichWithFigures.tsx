import type { Img } from "@/content/projects"
import Reveal from "./Reveal"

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
                        <Reveal as="span" className="cs-figure" key={f.src + (f.crop ? f.crop.y0 : "")}>
                            {f.html ? (
                                <div className="cs-graphic" dangerouslySetInnerHTML={{ __html: f.html }} />
                            ) : (
                            <a href={f.src} target="_blank" rel="noopener" aria-label={`Open full size: ${f.alt}`}>
                                {f.crop ? (
                                    <span
                                        className="cs-crop"
                                        role="img"
                                        aria-label={f.alt}
                                        style={{
                                            aspectRatio: `${f.crop.w} / ${f.crop.y1 - f.crop.y0}`,
                                            backgroundImage: `url(${f.src})`,
                                            backgroundPosition: `0 ${((f.crop.y0 / Math.max(1, f.crop.h - (f.crop.y1 - f.crop.y0))) * 100).toFixed(3)}%`,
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
