"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { nav } from "@/content/site"

export default function MenuVertical({ onNavigate }: { onNavigate?: () => void }) {
    const path = usePathname()
    return (
        <nav className="menu-vertical" aria-label="Footer">
            {nav.map((n) => {
                const active = n.href === "/" ? path === "/" : path?.startsWith(n.href)
                return (
                    <Link key={n.href} href={n.href} className={active ? "active" : ""} onClick={onNavigate}>
                        <span className="body-2">{n.label}</span>
                        <span className="body-3 num">{n.num}</span>
                    </Link>
                )
            })}
        </nav>
    )
}
