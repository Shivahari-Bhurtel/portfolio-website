import type { Project } from "../types/project";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectItemProps { project: Project; total: number; index: number }

const gallerySummaries: Record<string, string> = {
  "01": "Transfer learning and X-ray preprocessing for a tuberculosis screening workflow.",
  "02": "A CNN image-classification experiment for common canine skin conditions.",
  "03": "Data preparation and model comparison to explore student outcomes.",
  "04": "Gemini and FastAPI support job guidance, résumé help and career questions.",
};

export default function ProjectItem({ project, total, index }: ProjectItemProps) {
  const projectUrl = `/projects/${project.id}`;

  return (
    <article className="project-item" data-reveal data-reveal-delay={index * 0.09}>
      <Link className="project-media" to={projectUrl} aria-label={`View ${project.name} details`}>
        <img src={`/images/projects/${project.image}`} alt={project.imageAlt} loading="lazy" decoding="async" />
      </Link>
      <div className="project-info">
        <Link className="project-copy" to={projectUrl} aria-label={`Explore ${project.name}`}>
          <div className="project-meta">
            <span className="project-number">{project.id} / {String(total).padStart(2, "0")}</span>
            <span className="eyebrow project-category">{project.category}</span>
          </div>
          <div className="project-heading">
            <h3>{project.name}</h3>
            <ArrowUpRight className="project-arrow" size={20} aria-hidden="true" />
          </div>
          <p className="project-description">{gallerySummaries[project.id] ?? project.description}</p>
        </Link>
        {project.relatedRepository && (
          <a className="project-related-link" href={project.relatedRepository.url} target="_blank" rel="noreferrer">
            {project.relatedRepository.label} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
