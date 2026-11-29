import Link from "next/link"
import type { Project } from "@/content/projects"

export default function WorkCard({ p }: { p: Project }) {
    return (
        <Link href={`/projects/${p.slug}`} className="work-card">
            <span className="media">
                <img src={p.cover.src} alt={p.cover.alt} loading="lazy" />
            </span>
            <span className="meta body-2">
                <span className="roll">{p.rollNo}</span>
                <span className="text">
                    <span style={{ display: "flex", flexDirection: "column" }}>
                        <span>{p.title}</span>
                        <span className="cat">{p.category}</span>
                    </span>
                    <span>{p.year}</span>
                </span>
            </span>
        </Link>
    )
}
