export const metadata = { title: "Page not found — Harshita Chourasia" }

import Accent from "@/components/Accent"
import ArrowLink from "@/components/ArrowLink"
import GazeEye from "@/components/GazeEye"
import Nav from "@/components/Nav"
import WordRain from "@/components/WordRain"
import { PlusColumn } from "@/components/Plus"
import Reveal from "@/components/Reveal"

export default function NotFound() {
    return (
        <section className="page-hero card-hero" style={{ minHeight: "100vh", position: "relative" }}>
            <WordRain />
            <Nav />
            <div className="spacer" />
            <Reveal className="container" style={{ height: "66vh" }}>
                <div className="card">
                    <div style={{ width: 260, height: 148 }}>
                        <GazeEye dotColor="#EEF3ED" background="#070E1E" range={85} float={10} blink />
                    </div>
                    <div className="plus-title">
                        <PlusColumn />
                        <h1 className="h2">
                            <Accent text="404 *Error*" />
                        </h1>
                        <PlusColumn />
                    </div>
                    <ArrowLink href="/" label="Back to home" />
                </div>
                <div className="meta body-2">
                    <div className="left">
                        <span>#404</span>
                        <span className="muted">This page wandered off. The eye is still looking for it.</span>
                    </div>
                    <span>© 2026</span>
                </div>
            </Reveal>
        </section>
    )
}
