import { skills } from "../../data/constants";
import SkillCard from "./SkillCard";
import SectionHeading from "../Custom/SectionHeading";
import { useLanguage } from "../../context/language";

const half = Math.ceil(skills.length / 2);
const skillRows = [skills.slice(0, half), skills.slice(half)];

function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative">
      <div className="container-page flex flex-col items-center gap-14">
        <SectionHeading
          title={t("skills.title")}
          highlight={t("skills.highlight")}
          description={t("skills.description")}
        />
      </div>

      <div
        data-aos="fade-up"
        data-aos-delay="150"
        className="mx-auto mt-14 flex w-full max-w-7xl flex-col gap-4"
      >
        {skillRows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="marquee-mask flex w-full overflow-hidden py-2"
          >
            {/* The track holds two copies; padding equals the gap so -50% loops seamlessly. */}
            <div
              className={`skills-track flex w-max gap-4 pr-4 will-change-transform ${
                rowIndex % 2 === 1 ? "skills-track--reverse" : ""
              }`}
            >
              {[...row, ...row].map((skill, index) => (
                <SkillCard
                  key={index}
                  skill={skill}
                  isDuplicate={index >= row.length}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
