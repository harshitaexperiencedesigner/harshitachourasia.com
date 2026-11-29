"use client"
import TextStagger from "./TextStagger"
import Reveal from "./Reveal"

/** Large statement text that reveals line by line; *words* use the script accent. */
export default function Statement({ text, color = "var(--ice)", halfOpacity = false, className = "" }: { text: string; color?: string; halfOpacity?: boolean; className?: string }) {
    return (
        <Reveal className={"statement " + className}>
            <TextStagger
                text={text}
                delay={0.1}
                duration={0.7}
                color={color}
                font={{ fontSize: "var(--statement-size)", lineHeight: "var(--statement-lh)", letterSpacing: "var(--statement-ls)", textAlign: "left" }}
                variable={false}
                trigger="inView"
                halfOpacity={halfOpacity}
                accentFont="Betania Patmos GDL"
                accentColor="rgba(232, 240, 247, 0.55)"
                accentScale={1}
            />
        </Reveal>
    )
}
