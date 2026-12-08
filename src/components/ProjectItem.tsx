import type { Project } from "../types/project";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectItemProps {
  project: Project;
  total: number;
  index: number;
  isActive: boolean;
  isComplete: boolean;
}

const gallerySummaries: Record<string, string> = {
  "01": "Transfer learning and X-ray preprocessing for a tuberculosis screening workflow.",
  "02": "A CNN image-classification experiment for common canine skin conditions.",
  "03": "Data preparation and model comparison to explore student outcomes.",
  "04": "Gemini and FastAPI support job guidance, résumé help and career questions.",
};

export default function ProjectItem({ project, total, index, isActive, isComplete }: ProjectItemProps) {
  const projectUrl = `/projects/${project.id}`;
  const orientation = index % 2 === 1 ? "timeline-project--image-left" : "";
  const stateClass = `${isActive ? "is-current" : ""} ${isComplete ? "is-complete" : ""}`.trim();

  return (
    <li
      id={`project-${project.id}`}
      className={`timeline-project ${orientation} ${stateClass}`.trim()}
      data-project-id={project.id}
      data-project-index={index}
    >
      <div className="project-copy-side">
        <Link id={`project-${project.id}-content`} className="project-info" to={projectUrl} aria-label={`View ${project.name} case study`}>
          <div className="project-meta">
            <span className="project-number">{project.id} / {String(total).padStart(2, "0")}</span>
            <span className="eyebrow project-category">{project.category}</span>
          </div>
          <h3 className="project-title">{project.name}</h3>
          <p className="project-description">{gallerySummaries[project.id] ?? project.description}</p>
          {project.technologies && project.technologies.length > 0 && (
          <ul className="project-tags" aria-label="Technologies and methods">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          )}
          <span className="project-case-study">View case study <ArrowRight size={15} aria-hidden="true" /></span>
        </Link>
        {project.relatedRepository && (
          <a className="project-related-link" href={project.relatedRepository.url} target="_blank" rel="noreferrer">
            {project.relatedRepository.label} <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
      </div>

      <button
        className="timeline-marker"
        type="button"
        aria-label={`Scroll to ${project.name}`}
        aria-controls={`project-${project.id}-content`}
        aria-current={isActive ? "step" : undefined}
        onClick={() => {
          const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          document.getElementById(`project-${project.id}`)?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "center",
          });
        }}
      >
        <span className={`timeline-node${isActive ? " is-active" : ""}${isComplete ? " is-complete" : ""}`} />
      </button>

      <Link className="project-media" to={projectUrl} aria-label={`View ${project.name} case study`}>
        <picture className="project-media-inner">
          {project.optimizedImage && <source srcSet={`/images/projects/${project.optimizedImage}`} type="image/webp" />}
          <img
            src={`/images/projects/${project.image}`}
            alt={project.imageAlt}
            loading="eager"
            fetchPriority={index === 0 ? "auto" : "low"}
            decoding="async"
          />
        </picture>
        <span className="project-view">VIEW PROJECT <ArrowUpRight size={14} aria-hidden="true" /></span>
      </Link>
    </li>
  );
}
