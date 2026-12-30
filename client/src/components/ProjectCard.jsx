import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";

function ProjectCard({ project }) {
  return (
    <article
      className={`project-card ${project.live ? "project-card-clickable" : ""}`}
      onClick={() => {
        if (project.live) {
          window.open(project.live, "_blank", "noopener,noreferrer");
        }
      }}
      onKeyDown={(event) => {
        if (
          project.live &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          window.open(project.live, "_blank", "noopener,noreferrer");
        }
      }}
      role={project.live ? "link" : undefined}
      tabIndex={project.live ? 0 : undefined}
      aria-label={
        project.live ? `Visit ${project.name} live website` : undefined
      }
    >
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-type">{project.type}</span>
      </div>

      <div className="project-card-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
      </div>

      <div className="project-tech">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-card-bottom">
        <span>
          {project.live ? "VIEW LIVE PROJECT ↗" : "PROJECT / " + project.number}
        </span>

        <div className="project-card-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              onClick={(event) => event.stopPropagation()}
            >
              <SiGithub size={18} />
            </a>
          )}

          {project.live && <ArrowUpRight size={19} />}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;