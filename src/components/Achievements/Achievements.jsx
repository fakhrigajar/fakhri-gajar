import { useState } from "react";
import { achievements } from "../../data/constants";
import AchievementCard from "./AchievementCard";
import SectionHeading from "../Custom/SectionHeading";
import { useLanguage } from "../../context/language";

const INITIAL_VISIBLE = 6;

const MEDALS = [
  { place: 1, tier: "gold" },
  { place: 2, tier: "silver" },
  { place: 3, tier: "bronze" },
];

const medalCounts = MEDALS.map((medal) => ({
  ...medal,
  count: achievements.filter((achievement) => achievement.place === medal.place)
    .length,
})).filter((medal) => medal.count > 0);

const studentCount = new Set(
  achievements.flatMap((achievement) => achievement.students),
).size;

function Achievements() {
  const { t, localize } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  if (achievements.length === 0) return null;

  const localized = localize(achievements);
  const visibleAchievements = showAll
    ? localized
    : localized.slice(0, INITIAL_VISIBLE);

  const toggleShowAll = () => {
    if (showAll) {
      document
        .getElementById("achievements")
        ?.scrollIntoView({ behavior: "smooth" });
    }
    setShowAll(!showAll);
  };

  return (
    <section id="achievements" className="relative">
      <div className="container-page flex flex-col items-center gap-14">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading
            title={t("achievements.title")}
            highlight={t("achievements.highlight")}
            description={t("achievements.description")}
          />

          <ul
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {medalCounts.map((medal) => (
              <li
                key={medal.tier}
                className={`tier-${medal.tier} inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-card/70 px-3 py-1.5 text-xs font-medium text-text-secondary backdrop-blur`}
              >
                <span className="medal-dot h-2.5 w-2.5 rounded-full"></span>
                <span className="font-semibold text-text-primary">
                  {medal.count}
                </span>
                {t(`achievements.medals.${medal.tier}`)}
              </li>
            ))}
            <li className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-card/70 px-3 py-1.5 text-xs font-medium text-text-secondary backdrop-blur">
              <i aria-hidden="true" className="ri-team-line text-sm text-primary"></i>
              <span className="font-semibold text-text-primary">
                {studentCount}
              </span>
              {t(
                studentCount === 1
                  ? "achievements.count.student"
                  : "achievements.count.students",
              )}
            </li>
          </ul>
        </div>

        <div className="grid w-full gap-6 sm:grid-cols-2 desktop:grid-cols-3">
          {visibleAchievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.slug}
              achievement={achievement}
              index={index}
              revealed={index >= INITIAL_VISIBLE}
            />
          ))}
        </div>

        {achievements.length > INITIAL_VISIBLE && (
          <button
            type="button"
            onClick={toggleShowAll}
            aria-expanded={showAll}
            className="btn btn-ghost group"
          >
            {showAll
              ? t("achievements.showLess")
              : t("achievements.showAll", { count: achievements.length })}
            <i
              aria-hidden="true"
              className={`ri-arrow-down-s-line text-lg transition-transform duration-300 ${
                showAll ? "rotate-180" : "group-hover:translate-y-0.5"
              }`}
            ></i>
          </button>
        )}
      </div>
    </section>
  );
}

export default Achievements;
