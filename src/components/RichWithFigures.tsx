import type { Img } from "@/content/projects"
import Reveal from "./Reveal"

const splitBlocks = (html: string) => html.match(/<(p|ul|ol)>[\s\S]*?<\/\1>/g) || [html]

/** Case-study text where each paragraph is followed by its own research, wireframe or prototype images. */
export default function RichWithFigures({ html, figures = {} }: { html: string; figures?: Record<number, Img[]> }) {
    return (
        <div className="cs-flow">
            {splitBlocks(html).map((b, i) => (
                <div key={i} className="cs-step">
                    <div className="rich body-1" dangerouslySetInnerHTML={{ __html: b }} />
                    {(figures[i] || []).map((f) => (
                        <Reveal as="span" className="cs-figure" key={f.src}>
                            <a href={f.src} target="_blank" rel="noopener" aria-label={`Open full size: ${f.alt}`}>
                                <img src={f.src} alt={f.alt} loading="lazy" />
                            </a>
                            <span className="caption body-2">{f.alt}</span>
                            {f.links && (
                                <span className="proto-links">
                                    {f.links.map((l) => (
                                        <a key={l.href} className="proto-link body-2" href={l.href} target="_blank" rel="noopener noreferrer">
                                            {l.label}
                                            <span aria-hidden="true">↗</span>
                                        </a>
                                    ))}
                                </span>
                            )}
                        </Reveal>
                    ))}
                </div>
            ))}
        </div>
    )
}
