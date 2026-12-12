import { experiences } from "../../data/constants";
import ExperienceCard from "./ExperienceCard";
import SectionHeading from "../Custom/SectionHeading";
import { useLanguage } from "../../context/language";

import "react-vertical-timeline-component/style.min.css";

import { VerticalTimeline } from "react-vertical-timeline-component";

function Experience() {
  const { t, localize } = useLanguage();

  return (
    <section id="experience" className="overflow-hidden">
      <div className="container-page flex flex-col items-center gap-14">
        <SectionHeading
          title={t("experience.title")}
          highlight={t("experience.highlight")}
          description={t("experience.description")}
        />

        <VerticalTimeline className="journey-timeline">
          {localize(experiences).map((experience, index) => (
            <ExperienceCard key={index} experienceList={experience} />
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
}

export default Experience;
