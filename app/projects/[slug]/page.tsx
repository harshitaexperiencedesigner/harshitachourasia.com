import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ArrowLink from "@/components/ArrowLink"
import HeaderBar from "@/components/HeaderBar"
import HeroImage from "@/components/HeroImage"
import Nav from "@/components/Nav"
import WordRain from "@/components/WordRain"
import Parallax from "@/components/Parallax"
import { PlusColumn } from "@/components/Plus"
import Reveal from "@/components/Reveal"
import RichWithFigures from "@/components/RichWithFigures"
import ExternalArrowLink from "@/components/ExternalArrowLink"
import ReadingProgress from "@/components/ReadingProgress"
import SectionLabel from "@/components/SectionLabel"
import WorkCard from "@/components/WorkCard"
import SlideDeck from "@/components/SlideDeck"
import { getProject, projects } from "@/content/projects"

export function generateStaticParams() {
    return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const p = getProject(slug)
    if (!p) return {}
    return {
        title: `${p.title} — Harshita Chourasia`,
        description: `Harshita Chourasia’s ${p.category} case study on ${p.title}: ${p.largeTitle}`,
        openGraph: { images: [p.cover.src] },
    }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const p = getProject(slug)
    if (!p) notFound()
    const idx = projects.findIndex((x) => x.slug === p.slug)
    const others = [1, 2].map((k) => projects[(idx + k) % projects.length])
    const blocks = [
        { label: p.heading1, html: p.body1, figures: p.figures1, links: undefined },
        { label: p.heading2, html: p.body2, figures: p.figures2, links: p.prototypes },
    ]
    const inline = !!p.figures1
    return (
        <>
            <ReadingProgress />
            <section className="hero-sticky page-hero cs-hero">
                <HeroImage src={p.cover.src} alt={p.cover.alt} opacity={0.7} />
                <WordRain />
                <Nav />
                <div className="spacer" />
                <Reveal className="container">
                    <div style={{ height: 1 }} />
                    <div className="plus-title">
                        <PlusColumn />
                        <h1 className="h2" style={{ maxWidth: 900 }}>
                            {p.title}
                        </h1>
                        <PlusColumn />
                    </div>
                    <div className="bottom-row" style={{ padding: 0 }}>
                        <div className="left">
                            <span className="body-2 cat">{p.category}</span>
                            <div className="body-2 info" dangerouslySetInnerHTML={{ __html: p.description }} />
                        </div>
                        <span className="body-2">{p.year}</span>
                    </div>
                </Reveal>
            </section>

            {p.slides ? (
            <section className="section bg-grey cs-deck">
                <div className="inner top">
                    <HeaderBar num="(01)" title="(Case Study)" />
                </div>
                <div className="inner deck">
                    {p.prototypes && p.prototypes.length > 0 && (
                        <div className="deck-links">
                            {p.prototypes.map((l) => (
                                <ExternalArrowLink key={l.href} href={l.href} label={l.label} kind={l.kind} />
                            ))}
                        </div>
                    )}
                    <SlideDeck dir={p.slides.dir} count={p.slides.count} alt={p.slides.alt} seamless={p.slides.seamless} prefix={p.slides.prefix} />
                    <ArrowLink href="/projects" label="Back to portfolio" dark />
                </div>
            </section>
            ) : (
            <section className="section bg-grey cs-content">
                <div className="inner top">
                    <HeaderBar num="(01)" title="(Case Study)" />
                    <Reveal as="h2" className="large-title">
                        {p.largeTitle}
                    </Reveal>
                </div>
                <div className={"inner bottom" + (inline ? " inline" : "")}>
                    <div className="text-col">
                        {blocks.map((b, bi) => (
                            <div className="cs-block" key={b.label}>
                                <div className="label">
                                    <SectionLabel index={bi + 1} text={b.label} />
                                    {b.links && b.links.length > 0 && (
                                        <span className="proto-links">
                                            {b.links.map((l) => (
                                                <ExternalArrowLink key={l.href} href={l.href} label={l.label} kind={l.kind} />
                                            ))}
                                        </span>
                                    )}
                                </div>
                                <div className="cs-body">
                                    {inline ? (
                                        <RichWithFigures html={b.html} figures={b.figures} layout={p.figureLayout} />
                                    ) : (
                                        <div className="rich body-1" dangerouslySetInnerHTML={{ __html: b.html }} />
                                    )}
                                    {bi === 1 && p.videos && p.videos.length > 0 && (
                                        <div className="cs-videos">
                                            {p.videos.map((v) => (
                                                <div className="cs-video" key={v.src}>
                                                    <iframe src={v.src} title={v.title} loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        <div className="cs-block">
                            <div className="label">
                                <SectionLabel index={3} text={p.heading3} />
                            </div>
                            <div className="cs-notes">
                                <div className="list">
                                    {[
                                        { t: p.title1, d: p.text1 },
                                        { t: p.title2, d: p.text2 },
                                    ].map((n) => (
                                        <div className="note" key={n.t}>
                                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                                <span className="t body-1">{n.t}</span>
                                                <span className="d body-1">{n.d}</span>
                                            </div>
                                            <div className="line" />
                                        </div>
                                    ))}
                                </div>
                                <ArrowLink href="/projects" label="Back to portfolio" dark />
                            </div>
                        </div>
                    </div>
                    {!inline && <Reveal className="cs-images">
                        {p.gallery.map((g) => (
                            <div className="frame" key={g.src}>
                                <Parallax src={g.src} alt={g.alt} distance={12} />
                            </div>
                        ))}
                    </Reveal>}
                </div>
            </section>
            )}

            <section className="section bg-grey more-work">
                <div className="inner">
                    <HeaderBar num="(02)" title="(More Work)" />
                </div>
                <div className="inner work-grid">
                    {others.map((o) => (
                        <Reveal key={o.slug}>
                            <WorkCard p={o} />
                        </Reveal>
                    ))}
                </div>
            </section>
        </>
    )
}
