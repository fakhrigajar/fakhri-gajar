import { educations } from "../../data/constants";
import EducationCard from "./EducationCard";
import SectionHeading from "../Custom/SectionHeading";
import { useLanguage } from "../../context/language";

function Education() {
  const { t, localize } = useLanguage();

  return (
    <section id="education" className="relative">
      <div className="container-page flex flex-col items-center gap-14">
        <SectionHeading
          title={t("education.title")}
          highlight={t("education.highlight")}
          description={t("education.description")}
        />
        <div className="grid w-full gap-6 desktop:grid-cols-2">
          {localize(educations).map((education, index) => (
            <EducationCard
              key={index}
              educationList={education}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
