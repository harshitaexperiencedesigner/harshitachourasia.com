import GazeEye from "../GazeEye"
import HeaderBar from "../HeaderBar"
import Reveal from "../Reveal"
import Statement from "../Statement"
import { fullTime, internships } from "@/content/experience"

export default function ExperienceSection({ num = "(03)" }: { num?: string }) {
    return (
        <section className="section bg-grey experience" id="experience">
            <div className="inner stack">
                <HeaderBar num={num} title="(Experience)" white />
                <div className="eye">
                    <GazeEye dotColor="#EEF3ED" background="#070E1E" range={85} float={16} blink />
                </div>
                <Statement text="*2+ years* designing products across automotive, SaaS, edtech, healthtech and visual design." color="#ffffff" halfOpacity />
                <div className="exp-list">
                    <div className="exp-label">(Full time)</div>
                    <Reveal className="exp-row featured">
                        <div className="date">{fullTime.date}</div>
                        <div className="role">
                            <div className="title">{fullTime.title}</div>
                            <div className="company">{fullTime.company}</div>
                        </div>
                        <div className="desc">{fullTime.desc}</div>
                    </Reveal>
                    <div className="exp-label gap">(Internships)</div>
                    {internships.map((r) => (
                        <Reveal className="exp-row" key={r.title + r.date}>
                            <div className="date">{r.date}</div>
                            <div className="role">
                                <div className="title">{r.title}</div>
                                <div className="company">{r.company}</div>
                            </div>
                            <div className="desc">{r.desc}</div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
