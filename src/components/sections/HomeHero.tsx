"use client"
import { motion } from "framer-motion"
import ArrowLink from "../ArrowLink"
import Accent from "../Accent"
import HeroLoopVideo from "../HeroLoopVideo"
import Nav from "../Nav"
import WordRain from "../WordRain"
import YearLines from "../YearLines"
import { site } from "@/content/site"

const ease = [0.22, 1, 0.36, 1] as const

export default function HomeHero() {
    return (
        <section className="hero-sticky collapse-md home-hero">
            <div className="video">
                <HeroLoopVideo src={site.heroVideo} edgeFade={30} focus="50% 45%" />
            </div>
            <WordRain />
            <Nav />
            <div className="spacer" />
            <motion.div
                className="intro"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease }}
            >
                <h1 className="headline">
                    <Accent text="I make *Complex* products feel *Effortless*" />
                </h1>
                <p className="supporting">
                    End-to-End UX Designer turning user insights into scalable products by making everyday technology feel natural, accessible, and human.
                </p>
                <div className="actions">
                    <ArrowLink href="/projects" label="UX Case Studies" />
                    <ArrowLink href="#experience" label="Experience" />
                </div>
            </motion.div>
            <motion.div
                className="bottom"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3, ease }}
            >
                <YearLines stretch />
            </motion.div>
        </section>
    )
}
