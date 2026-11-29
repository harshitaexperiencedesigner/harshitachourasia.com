"use client"
import { motion } from "framer-motion"

/** Full-bleed hero background (110% so it can settle in with a slow scale). */
export default function HeroImage({ src, alt = "", opacity = 1 }: { src: string; alt?: string; opacity?: number }) {
    return (
        <motion.img
            className="hero-bg"
            src={src}
            alt={alt}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
    )
}
