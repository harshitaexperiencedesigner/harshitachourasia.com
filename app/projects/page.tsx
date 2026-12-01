import type { Metadata } from "next"
import HeaderBar from "@/components/HeaderBar"
import Nav from "@/components/Nav"
import WordRain from "@/components/WordRain"
import Reveal from "@/components/Reveal"
import WorkCard from "@/components/WorkCard"
import HeroImage from "@/components/HeroImage"
import { projects } from "@/content/projects"

export const metadata: Metadata = {
    title: "Harshita Chourasia — Selected Work",
    description: "Selected product, UX, responsible AI, spatial interaction, and visual storytelling projects by Harshita Chourasia.",
}

export default function ProjectsPage() {
    return (
        <>
            <section className="hero-sticky page-hero projects-hero">
                <HeroImage src="/images/editorial-hero.jpg" opacity={0.7} />
                <WordRain />
                <Nav />
                <div className="spacer" />
                <div className="bottom-row">
                    <div className="left-group">
                        <Reveal className="title-block">
                            <div className="selected">
                                <span className="big">Selected</span>
                                <span className="count">({String(projects.length).padStart(2, "0")})</span>
                            </div>
                            <span className="work-word accent">Work</span>
                        </Reveal>
                        <Reveal as="p" className="desc">
                            Eight projects across UX/UI, physical products, responsible AI, spatial interaction, and visual storytelling.
                        </Reveal>
                    </div>
                    <Reveal as="p" className="desc">
                        © 2026
                    </Reveal>
                </div>
            </section>
            <section className="section bg-space work-grid-section">
                <div className="inner">
                    <HeaderBar num="(01)" title="(Work)" />
                </div>
                <div className="inner work-grid">
                    {projects.map((p) => (
                        <Reveal key={p.slug}>
                            <WorkCard p={p} />
                        </Reveal>
                    ))}
                </div>
            </section>
        </>
    )
}
