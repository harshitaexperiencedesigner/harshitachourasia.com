import type { Metadata } from "next"
import Accent from "@/components/Accent"
import HeaderBar from "@/components/HeaderBar"
import HeroImage from "@/components/HeroImage"
import Nav from "@/components/Nav"
import WordRain from "@/components/WordRain"
import Parallax from "@/components/Parallax"
import Plus, { PlusColumn } from "@/components/Plus"
import Reveal from "@/components/Reveal"
import Statement from "@/components/Statement"
import ExperienceSection from "@/components/sections/ExperienceSection"
import Achievements from "@/components/sections/Achievements"
import { process } from "@/content/experience"

export const metadata: Metadata = {
    title: "Experience — Harshita Chourasia, UX Designer",
    description:
        "Work experience of Harshita Chourasia: 2+ years designing products across automotive, SaaS, edtech, healthtech and visual design, plus achievements.",
}

export default function ExperiencePage() {
    return (
        <>
            <section className="hero-sticky page-hero card-hero">
                <HeroImage src="/images/editorial-hero.jpg" />
                <WordRain />
                <Nav />
                <div className="spacer" />
                <Reveal className="container">
                    <div className="card">
                        <img src="/images/about-hero.jpg" alt="Sculptural paper, stone and glass objects linked by a blue thread" />
                        <div className="plus-title">
                            <PlusColumn />
                            <h1 className="h2">
                                <Accent text="Hi, I’m *Harshita* Chourasia." />
                            </h1>
                            <PlusColumn />
                        </div>
                    </div>
                    <div className="meta body-2">
                        <div className="left">
                            <span>(Designer, illustrator, explorer)</span>
                            <span className="muted">
                                I am a UX/UI and product designer pursuing a Master’s in Design at IIT Roorkee. I blend logic with emotion and structure with soul.
                            </span>
                        </div>
                        <span>Bhopal, India</span>
                    </div>
                </Reveal>
            </section>

            <section className="section bg-space about-page" id="about">
                <div className="inner top">
                    <HeaderBar num="(01)" title="(About)" />
                    <Statement
                        text="From *illustrations* to interfaces and physical concepts, I craft experiences that feel as considered as they function, grounded in curiosity, research, prototyping and *visual storytelling*"
                        color="#ffffff"
                        halfOpacity
                    />
                </div>
                <div className="inner" style={{ display: "flex", flexDirection: "column", gap: 50 }}>
                    <Reveal className="image">
                        <Parallax src="/images/about-studio.jpg" alt="Sketchbook, material swatches and models on a studio desk" distance={16} />
                    </Reveal>
                    <div className="process">
                        {process.map((p) => (
                            <Reveal className="process-card" key={p.num}>
                                <div className="line" />
                                <div className="row">
                                    <span className="num body-1">{p.num}</span>
                                    <span className="title">{p.title}</span>
                                    <div className="desc-col">
                                        <p className="desc body-1">{p.desc}</p>
                                        <div className="points">
                                            <span className="body-1">{p.heading}</span>
                                            {p.points.map((pt) => (
                                                <span className="point body-2" key={pt}>
                                                    <Plus small />
                                                    {pt}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <ExperienceSection num="(02)" />
            <Achievements num="(03)" />
        </>
    )
}
