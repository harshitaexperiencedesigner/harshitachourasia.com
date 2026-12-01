import { site } from "@/content/site"

export const LinkedInIcon = ({ size = 16 }: { size?: number }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor" style={{ flex: "none" }}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
)

export const BehanceIcon = ({ size = 16 }: { size?: number }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor" style={{ flex: "none" }}>
        <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm-.169-7.42c.442.016.877-.115 1.236-.373.34-.27.522-.692.484-1.124.009-.256-.042-.51-.152-.741a1.29 1.29 0 0 0-.418-.464 1.82 1.82 0 0 0-.596-.233 3.833 3.833 0 0 0-.716-.064H3.374v3.001l3.169-.002Zm12.69 1.104a2.14 2.14 0 0 0-1.6-.585 2.506 2.506 0 0 0-1.169.234 2.297 2.297 0 0 0-.738.585 2.033 2.033 0 0 0-.404.75 3.236 3.236 0 0 0-.129.712h4.733a3.075 3.075 0 0 0-.693-1.696ZM15.249 4.778h6.077v1.408h-6.077V4.778Z" />
    </svg>
)

export const DownloadIcon = ({ size = 15 }: { size?: number }) => (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
        <path d="M8 1.5v9M4.5 7 8 10.5 11.5 7M2.5 14h11" />
    </svg>
)

/** Round icon buttons for Behance + LinkedIn (top nav and phone menu). */
export function SocialIconButtons() {
    return (
        <div className="social-icons">
            <a href={site.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance" title="Behance">
                <BehanceIcon size={17} />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <LinkedInIcon size={15} />
            </a>
        </div>
    )
}

/** Arrow-button treatment (same as "Contact me") with a leading icon. */
export function IconArrowLink({ href, label, kind }: { href: string; label: string; kind: "behance" | "linkedin" | "resume" }) {
    const icon = kind === "behance" ? <BehanceIcon /> : kind === "linkedin" ? <LinkedInIcon size={14} /> : <DownloadIcon />
    const extra = kind === "resume" ? { download: "Harshita-Chourasia-Resume.pdf" } : { target: "_blank", rel: "noopener noreferrer" }
    return (
        <a href={href} className="arrow-link ext" {...extra}>
            <span className="al-content">
                <span className="al-label">
                    {icon}
                    <span className="body-1">{label}</span>
                </span>
                <span className="al-icon" aria-hidden="true">
                    <i />
                    <i />
                </span>
            </span>
            <span className="al-underline" />
        </a>
    )
}
