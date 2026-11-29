import Reveal from "./Reveal"

export default function HeaderBar({ num, title, white = false }: { num: string; title: string; white?: boolean }) {
    return (
        <Reveal className={"header-bar" + (white ? " white" : "")}>
            <div className="line" />
            <div className="row body-2">
                <div className="roll">
                    <span className="dot" />
                    <span>{num}</span>
                </div>
                <div className="details">
                    <span>{title}</span>
                    <span className="year">© 2026</span>
                </div>
            </div>
        </Reveal>
    )
}
