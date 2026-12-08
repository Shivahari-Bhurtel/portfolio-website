import type { Project } from "../types/project";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectItemProps {
  project: Project;
  index: number;
  isActive: boolean;
  isComplete: boolean;
}

const projectSummaries: Record<string, string> = {
  "01": "A computer-vision workflow for screening chest X-rays for signs of tuberculosis.",
  "02": "A six-class image classifier comparing a baseline CNN with pretrained EfficientNet-B0.",
  "03": "A predictive-modeling experiment to estimate final grades from academic patterns.",
  "04": "A FastAPI assistant connecting platform-aware chat, job guidance, resume help and voice features.",
};

const rightProjectSummaryLines: Record<string, [string, string]> = {
  "02": ["A six-class image classifier", "comparing a baseline CNN with pretrained EfficientNet-B0."],
  "04": ["A FastAPI assistant", "for platform-aware chat, job guidance, resume help, and voice."],
};

export default function ProjectItem({ project, index, isActive, isComplete }: ProjectItemProps) {
  const projectUrl = `/projects/${project.id}`;
  const previewImage = project.cardPreview?.image ?? project.image;
  const previewOptimizedImage = project.cardPreview?.optimizedImage ?? project.optimizedImage;
  const previewAlt = project.cardPreview?.alt ?? project.imageAlt;
  const evaluation = project.evaluation;
  const cardMetrics = evaluation?.cardMetricOrder
    ? evaluation.cardMetricOrder.flatMap((label) => {
      const metric = evaluation.metrics.find((item) => item.label === label);
      return metric ? [metric] : [];
    })
    : evaluation?.metrics.slice(0, 2) ?? [];
  const orientation = index % 2 === 1 ? "timeline-project--image-left" : "";
  const summaryLines = index % 2 === 1 ? rightProjectSummaryLines[project.id] : undefined;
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
            <span className="project-number" aria-label={`Project ${project.id}`}>{project.id}</span>
          </div>
          <h3 className="project-title">{project.name}</h3>
          <p className={`project-description${summaryLines ? " project-description--split" : ""}`}>
            {summaryLines
              ? summaryLines.map((line) => <span className="project-description-line" key={line}>{line}</span>)
              : projectSummaries[project.id] ?? project.description}
          </p>
          {project.highlight && <p className="project-highlight">{project.highlight}</p>}
          {project.evaluation && (
            <div className="project-card-findings" aria-label="Reported model results">
              {cardMetrics.map((metric) => (
                <div className="project-card-metric" key={metric.label}>
                  <strong>{metric.cardValue ?? metric.value}</strong><span>{metric.label}</span>
                </div>
              ))}
              <p>{project.evaluation.cardNote}</p>
            </div>
          )}
          {project.technologies && project.technologies.length > 0 && (
            <>
              <span className="project-method-label">Approach</span>
              <ul className="project-tags" aria-label="Technologies and methods">
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </>
          )}
          <span className="project-case-study">
            View case study
            {index % 2 === 1
              ? <ArrowDownLeft size={15} aria-hidden="true" />
              : <ArrowUpRight size={15} aria-hidden="true" />}
          </span>
        </Link>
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
          {previewOptimizedImage && <source srcSet={`/images/projects/${previewOptimizedImage}`} type="image/webp" />}
          <img
            src={`/images/projects/${previewImage}`}
            alt={previewAlt}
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
