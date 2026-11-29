import Link from "next/link"

export default function CtaCard() {
    return (
        <Link href="/contact" className="cta-card">
            <img className="photo" src="/images/harshita.jpg" alt="Harshita Chourasia" width={72} height={72} />
            <span className="content">
                <span className="head body-2">
                    <span>Meet the DESIGNER</span>
                    <svg className="squares" viewBox="0 0 14 14" aria-hidden="true">
                        <rect x="6" y="1" width="7" height="7" fill="rgba(232,240,247,0.55)" />
                        <rect x="1" y="7.5" width="5.5" height="5.5" fill="rgba(232,240,247,0.55)" />
                    </svg>
                </span>
                <span className="body-2 muted" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span>Harshita Chourasia</span>
                    <span>UX Enthusiast</span>
                </span>
            </span>
        </Link>
    )
}
