import type { Metadata } from "next"
import Accent from "@/components/Accent"
import ContactForm from "@/components/ContactForm"
import Nav from "@/components/Nav"
import Parallax from "@/components/Parallax"
import Reveal from "@/components/Reveal"

export const metadata: Metadata = {
    title: "Contact Harshita Chourasia — Designer",
    description: "Contact Harshita Chourasia for internships, collaborations, and product, UX, or research design opportunities.",
}

export default function ContactPage() {
    return (
        <section className="section contact">
            <Nav />
            <div className="spacer" />
            <div className="container">
                <Reveal className="image">
                    <Parallax src="/images/editorial-hero.jpg" alt="Stone sculpture and glass panel linked by a blue thread" distance={8} />
                    <svg className="mark" viewBox="0 0 208 147" aria-hidden="true">
                        <rect x="0" y="40" width="62" height="62" rx="10" fill="#fff" />
                        <rect x="106" y="0" width="102" height="102" rx="10" fill="#fff" />
                        <rect x="62" y="102" width="44" height="45" rx="8" fill="#fff" />
                    </svg>
                </Reveal>
                <div className="form-col">
                    <div className="form-top">
                        <Reveal as="h1" className="title">
                            <Accent text="Have a project, opportunity, or *idea* to discuss? I’d love to hear from you." />
                        </Reveal>
                        <Reveal as="p" className="lede">
                            Share a little about what you’re thinking. I’ll get back to you as soon as I can.
                        </Reveal>
                    </div>
                    <ContactForm />
                </div>
            </div>
        </section>
    )
}
