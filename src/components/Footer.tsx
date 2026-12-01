import ArrowLink from "./ArrowLink"
import MenuVertical from "./MenuVertical"
import PixelHands from "./PixelHands"
import Plus from "./Plus"
import Reveal from "./Reveal"
import YearLines from "./YearLines"
import Accent from "./Accent"
import { site } from "@/content/site"
import { IconArrowLink } from "./SocialIcons"

export default function Footer() {
    return (
        <footer className="footer">
            <div className="line" />
            <div className="top">
                <div className="left">
                    <Reveal className="content">
                        <h2 className="heading">
                            <Accent text="Let’s make something *thoughtful*." />
                        </h2>
                        <p className="supporting">Available for internships, collaborations, and design opportunities.</p>
                    </Reveal>
                    <Reveal className="footer-actions">
                        <ArrowLink href="/contact" label="Contact me" />
                        <IconArrowLink href={site.resume} label="Resume" kind="resume" />
                        <IconArrowLink href={site.linkedin} label="LinkedIn" kind="linkedin" />
                        <IconArrowLink href={site.behance} label="Behance" kind="behance" />
                    </Reveal>
                </div>
                <div className="right">
                    <MenuVertical />
                </div>
            </div>
            <div className="hands">
                <PixelHands color="#E8F0F7" reach={26} float={6} scatter vignette={0.5} bias={0} leftFade={0.15} rightFade={0.15} />
            </div>
            <div className="details" aria-hidden="true">
                <Plus />
                <Plus small />
                <Plus />
            </div>
            <div className="bottom">
                <YearLines />
            </div>
        </footer>
    )
}
