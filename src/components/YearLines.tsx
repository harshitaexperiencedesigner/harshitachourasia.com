export default function YearLines({ stretch = false }: { stretch?: boolean }) {
    const ticks = Array.from({ length: 11 })
    return (
        <div className={"year-lines body-1" + (stretch ? " stretch" : "")}>
            <span>© 2026</span>
            <span className="ticks" aria-hidden="true">
                {ticks.map((_, i) => (
                    <i key={i} className={i === 5 ? "tall" : ""} />
                ))}
            </span>
            <span>INDIA</span>
        </div>
    )
}
