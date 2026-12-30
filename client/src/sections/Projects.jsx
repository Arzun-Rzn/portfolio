import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";
import personal from "../data/personal";
import { ArrowUpRight } from "lucide-react";

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading
          number="04"
          eyebrow="SELECTED WORK"
          title="Things I've built."
          description="A selection of personal, freelance, and professional projects."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        <a
          className="projects-github-link"
          href={personal.github}
          target="_blank"
          rel="noreferrer"
        >
          Explore more on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

export default Projects;