import HeaderBar from "../HeaderBar"
import Statement from "../Statement"

export default function HomeAbout() {
    return (
        <section className="section bg-space about-home" id="about">
            <div className="inner top">
                <HeaderBar num="(01)" title="(About)" />
                <Statement text="I design where *research* meets *imagination*, turning tangled human problems into products that feel obvious, calm, and quietly delightful across screens, objects, and stories." />
            </div>
            <div className="spacer" />
        </section>
    )
}
