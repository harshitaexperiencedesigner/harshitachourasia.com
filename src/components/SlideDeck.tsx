"use client"
import { motion } from "framer-motion"

/** The case study as its original visual deck: each page full width, fading up as it scrolls in. */
export default function SlideDeck({ dir, count, alt, seamless = false, prefix = "" }: { dir: string; count: number; alt: string; seamless?: boolean; prefix?: string }) {
    const pages = Array.from({ length: count }, (_, i) => String(i + 1).padStart(2, "0"))
    return (
        <div className={"slide-deck" + (seamless ? " seamless" : "")}>
            {pages.map((n, i) => (
                <motion.img
                    key={n}
                    src={`/images/cs/${dir}/${prefix}${n}.jpg`}
                    alt={`${alt}, page ${i + 1} of ${count}`}
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                    initial={seamless ? false : { opacity: 0, y: 40 }}
                    whileInView={seamless ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
            ))}
        </div>
    )
}
