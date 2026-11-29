const FigmaLogo = () => (
    <svg viewBox="0 0 38 57" width="11" height="16" aria-hidden="true" style={{ flex: "none" }}>
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
        <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
    </svg>
)

const WebIcon = () => (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" style={{ flex: "none" }} fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="8" cy="8" r="6.5" />
        <path d="M1.5 8h13M8 1.5c2 2 2.8 4.2 2.8 6.5S10 12.5 8 14.5M8 1.5C6 3.5 5.2 5.7 5.2 8S6 12.5 8 14.5" />
    </svg>
)

/** Same look as the site's arrow buttons, for links that open in a new tab. */
export default function ExternalArrowLink({ href, label, kind = "web" }: { href: string; label: string; kind?: "figma" | "web" }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="arrow-link dark ext">
            <span className="al-content">
                <span className="al-label">
                    {kind === "figma" ? <FigmaLogo /> : <WebIcon />}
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
