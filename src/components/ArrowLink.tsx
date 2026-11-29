import Link from "next/link"

export default function ArrowLink({
    href,
    label,
    dark = false,
    full = false,
    className = "",
}: {
    href: string
    label: string
    dark?: boolean
    full?: boolean
    className?: string
}) {
    return (
        <Link href={href} className={`arrow-link${dark ? " dark" : ""}${full ? " full" : ""} ${className}`}>
            <span className="al-content">
                <span className="body-1">{label}</span>
                <span className="al-icon" aria-hidden="true">
                    <i />
                    <i />
                </span>
            </span>
            <span className="al-underline" />
        </Link>
    )
}
