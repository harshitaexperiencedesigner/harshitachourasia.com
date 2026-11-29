import Accent from "@/components/Accent"
import ArrowLink from "@/components/ArrowLink"
import GazeEye from "@/components/GazeEye"
import Nav from "@/components/Nav"
import { PlusColumn } from "@/components/Plus"
import Reveal from "@/components/Reveal"

export default function NotFound() {
    return (
        <section className="page-hero card-hero bg-space" style={{ minHeight: "100vh", position: "relative", background: "var(--space-blue)" }}>
            <Nav />
            <div className="spacer" />
            <Reveal className="container" style={{ height: "66vh" }}>
                <div className="card" style={{ background: "var(--space-blue-light)" }}>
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
                    <ArrowLink href="/" label="Back To Home" />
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
