"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

/** Image taller than its frame that drifts as the frame scrolls through view. */
export default function Parallax({ src, alt, distance = 18 }: { src: string; alt: string; distance?: number }) {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
    const y = useTransform(scrollYProgress, [0, 1], [`-${distance}%`, `${distance}%`])
    return (
        <div ref={ref} className="parallax">
            <motion.img src={src} alt={alt} style={{ y }} loading="lazy" />
        </div>
    )
}
