"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { nav } from "@/content/site"
import CtaCard from "./CtaCard"
import MenuVertical from "./MenuVertical"
import ResumeButton from "./ResumeButton"

const ease = [0.22, 1, 0.36, 1] as const

export default function Nav() {
    const path = usePathname()
    const [open, setOpen] = useState(false)
    return (
        <>
            <motion.header
                className="nav"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease }}
            >
                <Link href="/" className="logo" aria-label="Home">
                    HC
                </Link>
                <nav className="menu" aria-label="Main">
                    {nav.map((n, i) => {
                        const active = n.href === "/" ? path === "/" : path?.startsWith(n.href)
                        return (
                            <motion.span
                                key={n.href}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 + i * 0.06, ease }}
                            >
                                <Link href={n.href} className={"menu-item" + (active ? " active" : "")}>
                                    <span className="name body-2">{n.label}</span>
                                    <span className="num body-3">{n.num}</span>
                                </Link>
                            </motion.span>
                        )
                    })}
                </nav>
                <div className="cta-wrap">
                    <ResumeButton />
                    <CtaCard />
                </div>
            </motion.header>

            <div className="nav-mobile">
                <AnimatePresence initial={false}>
                    {open ? (
                        <motion.div
                            key="open"
                            className="panel"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.45, ease }}
                        >
                            <div className="bar" style={{ padding: "24px 0 0" }}>
                                <button className="burger open" aria-label="Close menu" onClick={() => setOpen(false)}>
                                    <i />
                                    <i />
                                </button>
                                <Link href="/" className="logo" onClick={() => setOpen(false)}>
                                    HC
                                </Link>
                            </div>
                            <MenuVertical onNavigate={() => setOpen(false)} />
                            <ResumeButton />
                            <CtaCard />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="closed"
                            className="bar"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <button className="burger" aria-label="Open menu" onClick={() => setOpen(true)}>
                                <i />
                                <i />
                            </button>
                            <div className="bar-right">
                                <ResumeButton />
                                <Link href="/" className="logo">
                                    HC
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    )
}
