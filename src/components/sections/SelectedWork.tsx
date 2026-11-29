import ArrowLink from "../ArrowLink"
import HeaderBar from "../HeaderBar"
import Reveal from "../Reveal"
import ScrollCounter from "../ScrollCounter"
import WorkCard from "../WorkCard"
import { featured } from "@/content/projects"

export default function SelectedWork() {
    return (
        <section className="section bg-near-black selected-work" id="work">
            <div className="inner">
                <HeaderBar num="(02)" title="(Selected work)" />
            </div>
            <Reveal className="inner bottom">
                <div className="left">
                    <ScrollCounter total={featured.length} linkMatch="/projects/" fontSize={56} weight={300} color="#E8F0F7" muted="rgba(232,240,247,0.45)" />
                    <div className="line" />
                    <ArrowLink href="/projects" label="View all projects" dark />
                </div>
                <div className="cards">
                    {featured.map((p) => (
                        <div className="card-wrap" key={p.slug}>
                            <WorkCard p={p} />
                        </div>
                    ))}
                </div>
            </Reveal>
        </section>
    )
}
