import AchievementReel from "../AchievementReel"
import HeaderBar from "../HeaderBar"
import { achievements } from "@/content/experience"

export default function Achievements({ num = "(05)" }: { num?: string }) {
    return (
        <section className="section bg-space achievements" id="achievements">
            <div className="inner">
                <HeaderBar num={num} title="(Achievements)" />
            </div>
            <div className="ach-reel">
            <AchievementReel
                images={achievements.map((a) => a.src)}
                captions={achievements.map((a) => a.caption)}
                height={340}
                gap={20}
                radius={6}
                speed={40}
                reverse={false}
                pauseOnHover
                fadeEdges
                mono={false}
            />
            </div>
        </section>
    )
}
