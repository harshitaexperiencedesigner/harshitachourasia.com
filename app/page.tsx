import HomeHero from "@/components/sections/HomeHero"
import HomeAbout from "@/components/sections/HomeAbout"
import SelectedWork from "@/components/sections/SelectedWork"
import ExperienceSection from "@/components/sections/ExperienceSection"
import Principle from "@/components/sections/Principle"
import Achievements from "@/components/sections/Achievements"

export default function Home() {
    return (
        <>
            <HomeHero />
            <HomeAbout />
            <Achievements num="(02)" />
            <SelectedWork />
            <ExperienceSection num="(04)" />
            <Principle />
        </>
    )
}
