import { site } from "@/content/site"

export default function CtaCard() {
    return (
        <a href={site.resume} download="Harshita-Chourasia-Resume.pdf" className="cta-card" aria-label="Download Harshita Chourasia's resume (PDF)">
            <img className="photo" src="/images/harshita.jpg" alt="" width={72} height={72} />
            <span className="content">
                <span className="head body-2">
                    <span>Get my RESUME</span>
                    <svg className="squares" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M7 1.5v8M3.8 6.5 7 9.7l3.2-3.2M2.5 12.5h9" fill="none" stroke="rgba(232,240,247,0.7)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
                <span className="body-2 muted" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span>Harshita Chourasia</span>
                    <span>UX Designer · PDF</span>
                </span>
            </span>
        </a>
    )
}
