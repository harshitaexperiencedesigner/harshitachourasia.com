import type { Metadata } from "next"
import Accent from "@/components/Accent"
import ContactForm from "@/components/ContactForm"
import Nav from "@/components/Nav"
import WordRain from "@/components/WordRain"
import HeroLoopVideo from "@/components/HeroLoopVideo"
import { site } from "@/content/site"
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
                    <WordRain />
                    <div className="contact-video">
                        <HeroLoopVideo src={site.heroVideo} edgeFade={30} focus="50% 45%" />
                    </div>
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
