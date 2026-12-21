"use client"
import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"

/**
 * A MacBook drawn in CSS. As it scrolls into view the lid swings open,
 * then the screenshot inside scrolls so the whole page is seen.
 * `shift` = how far (in % of the image's own height) the screenshot travels.
 */
export default function MacbookScroll({ src, alt, shift = 51.5 }: { src: string; alt: string; shift?: number }) {
    const ref = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
    const p = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35 })
    const lid = useTransform(p, [0.08, 0.42], [-78, 0])
    const scale = useTransform(p, [0.08, 0.42], [0.82, 1])
    const lift = useTransform(p, [0.08, 0.42], [60, 0])
    const glow = useTransform(p, [0.25, 0.45], [0, 1])
    const y = useTransform(p, [0.45, 0.8], ["0%", `-${shift}%`])

    return (
        <div ref={ref} className="mbp" role="img" aria-label={alt}>
            <motion.div className="mbp-device" style={reduce ? undefined : { scale, y: lift }}>
                <div className="mbp-hinge-wrap">
                    <motion.div className="mbp-lid" style={reduce ? undefined : { rotateX: lid }}>
                        <div className="mbp-bezel">
                            <span className="mbp-cam" />
                            <div className="mbp-screen">
                                <motion.img src={src} alt="" draggable={false} style={reduce ? undefined : { y }} />
                                <motion.span className="mbp-glare" style={reduce ? undefined : { opacity: glow }} />
                            </div>
                        </div>
                    </motion.div>
                </div>
                <div className="mbp-base">
                    <span className="mbp-notch" />
                </div>
            </motion.div>
        </div>
    )
}
