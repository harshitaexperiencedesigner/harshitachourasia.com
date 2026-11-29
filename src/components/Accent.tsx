import React from "react"

/** Renders text where *words* in asterisks use the script accent font. */
export default function Accent({ text }: { text: string }) {
    const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
    return (
        <>
            {parts.map((p, i) =>
                p.startsWith("*") && p.endsWith("*") ? (
                    <span key={i} className="accent">
                        {p.slice(1, -1)}
                    </span>
                ) : (
                    <React.Fragment key={i}>{p}</React.Fragment>
                )
            )}
        </>
    )
}
