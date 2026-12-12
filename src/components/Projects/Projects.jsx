import { projects } from "../../data/constants";
import ProjectCard from "./ProjectCard";
import SectionHeading from "../Custom/SectionHeading";
import { useLanguage } from "../../context/language";

function Projects() {
  const { t, localize } = useLanguage();

  return (
    <section id="projects" className="relative">
      <div className="container-page flex flex-col items-center gap-14">
        <SectionHeading
          title={t("projects.title")}
          highlight={t("projects.highlight")}
          description={t("projects.description")}
        />
        <div className="grid w-full gap-6 sm:grid-cols-2 desktop:grid-cols-3">
          {localize(projects).map((project, index) => (
            <ProjectCard key={index} projectsList={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
