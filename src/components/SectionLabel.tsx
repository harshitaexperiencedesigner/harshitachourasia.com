/** Case-study section heading: small index, then the title with its last word in the script accent (single-word titles stay plain). */
export default function SectionLabel({ index, text }: { index: number; text: string }) {
    const clean = text.replace(/^\(|\)$/g, "").trim()
    const words = clean.split(" ")
    const last = words.pop() || ""
    const lead = words.join(" ")
    return (
        <span className="section-label">
            <span className="sl-index body-3">{String(index).padStart(2, "0")}</span>
            <span className="sl-title">
                {lead ? (
                    <>
                        {lead} <span className="accent">{last}</span>
                    </>
                ) : (
                    last
                )}
            </span>
        </span>
    )
}
