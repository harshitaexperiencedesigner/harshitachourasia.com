"use client"
import { motion, useReducedMotion } from "framer-motion"
import React, { useEffect, useRef, useState } from "react"

/**
 * Framer's "appear" effect used across the site: fades up from 40px when it
 * enters, and fades out upward (-40px) once it has scrolled past the top.
 */
export default function Reveal({
    children,
    className,
    style,
    as = "div",
    delay = 0,
    y = 40,
    amount = 0.2,
}: {
    children: React.ReactNode
    className?: string
    style?: React.CSSProperties
    as?: "div" | "section" | "p" | "h1" | "h2" | "span" | "li"
    delay?: number
    y?: number
    amount?: number
}) {
    const ref = useRef<HTMLElement | null>(null)
    const reduce = useReducedMotion()
    const [state, setState] = useState<"below" | "in" | "above">("below")

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) setState("in")
                else setState(e.boundingClientRect.top < 0 ? "above" : "below")
            },
            { threshold: amount }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [amount])

    const Comp = motion[as] as typeof motion.div
    const offset = reduce ? 0 : y
    return (
        <Comp
            ref={ref as React.Ref<HTMLDivElement>}
            className={className}
            style={style}
            data-reveal=""
            initial={{ opacity: 0, y: offset }}
            animate={
                state === "in"
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: state === "above" ? -offset : offset }
            }
            transition={{ duration: 0.8, delay: state === "in" ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </Comp>
    )
}
