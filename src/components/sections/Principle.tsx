import Accent from "../Accent"
import HeaderBar from "../HeaderBar"
import Reveal from "../Reveal"

export default function Principle() {
    return (
        <section className="section bg-space principle">
            <div className="inner">
                <HeaderBar num="(04)" title="(Design principle)" />
            </div>
            <div className="inner box">
                <Reveal as="p" className="quote">
                    <Accent text="“The strongest ideas emerge when *empathy*, *structure*, and *craft* are allowed to challenge one another.”" />
                </Reveal>
                <Reveal as="p" className="by">
                    Harshita Chourasia, Designer, Illustrator, Explorer
                </Reveal>
            </div>
        </section>
    )
}
