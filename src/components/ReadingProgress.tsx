"use client"
import { motion, useScroll, useSpring } from "framer-motion"

/** Thin bar fixed to the top of the screen that fills as the case study is read. */
export default function ReadingProgress() {
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 })
    return <motion.div className="reading-progress" style={{ scaleX }} aria-hidden="true" />
}
