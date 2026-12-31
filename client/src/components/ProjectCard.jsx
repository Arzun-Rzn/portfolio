import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      {project.live && (
        <a
          className="project-card-overlay-link"
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.name} website`}
        />
      )}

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
          {project.live ? "VIEW LIVE PROJECT ↗" : `PROJECT / ${project.number}`}
        </span>

        <div className="project-card-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code`}
              className="project-github-link"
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