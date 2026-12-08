import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siGithub } from "simple-icons";
import Navbar from "../components/Navbar.tsx";
import Footer from "../components/Footer.tsx";
import { projects } from "../data/projects.ts";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = project ? `${project.name} — Shivahari Bhurtel` : "Project not found — Shivahari Bhurtel";
    return () => { document.title = "Shivahari — AI, software & curiosity"; };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;
  const caseStudyFigures = project.caseStudyFigures;
  const paperLayout = project.evaluation?.presentation === "paper";
  const compactFigures = project.compactCaseStudyFigures === true;
  const visualsAtTop = project.caseStudyVisualsBeforeEvaluation === true;
  const comparisonLabels = project.evaluation
    ? Array.from(new Set(project.evaluation.models.flatMap((model) => model.metrics.map((metric) => metric.label))))
    : [];
  const caseStudyFiguresSection = caseStudyFigures && (
    <section className={`project-figures${paperLayout ? " project-figures--paper" : ""}${project.compactCaseStudyFigures ? " project-figures--compact" : ""}`} aria-labelledby="project-figures-title">
      <div className="project-figures-heading">
        {!compactFigures && <p className="eyebrow">{paperLayout ? "Figure summary" : "Project visuals"}</p>}
        <h2 id="project-figures-title">{paperLayout ? "Notebook figures." : compactFigures ? "System and product screens." : "A closer look."}</h2>
      </div>
      {compactFigures ? (
        <div className="project-figure-grid">
          {caseStudyFigures.map((figure) => (
            <figure className="project-figure-card" key={figure.src}>
              <div className="project-figure-image"><img src={`/images/projects/${figure.src}`} alt={figure.alt} loading="lazy" decoding="async" /></div>
              <figcaption><span className="project-figure-category">{figure.group}</span><strong>{figure.title}</strong><span>{figure.caption}</span></figcaption>
            </figure>
          ))}
        </div>
      ) : Array.from(new Set(caseStudyFigures.map((figure) => figure.group))).map((group) => (
        <div className="project-figure-group" key={group}>
          <h3>{group}</h3>
          <div className="project-figure-grid">
            {caseStudyFigures.filter((figure) => figure.group === group).map((figure) => (
              <figure className={`project-figure-card${figure.featured ? " project-figure-card--featured" : ""}`} key={figure.src}>
                <div className="project-figure-image"><img src={`/images/projects/${figure.src}`} alt={figure.alt} loading="lazy" decoding="async" /></div>
                <figcaption><strong>{figure.title}</strong><span>{figure.caption}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
  const projectPreview = (
    <figure className={`project-detail-image${visualsAtTop ? " project-detail-image--compact" : ""}`}>
      <img src={`/images/projects/${project.image}`} alt={project.imageAlt} />
      <figcaption>{project.name} · Selected project</figcaption>
    </figure>
  );

  return <div className="site project-page">
    <Navbar />
    <main className="project-detail page-width">
      <Link className="project-back" to="/#projects"><ArrowLeft size={16} /> Back</Link>
      <div className="project-detail-copy">
        <h1>{project.name}</h1>
        <p>{project.description}</p>
        <div className="project-detail-actions">
          {project.demo && <a className="hero-button hero-button-primary" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} /></a>}
          <a className="hero-button hero-button-secondary project-brand-link" href={project.github} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} /></svg> GitHub <ArrowUpRight size={14} />
          </a>
          <a className="hero-button hero-button-secondary project-brand-link" href="https://www.linkedin.com/in/shivahari-bhurtel-886118359/" target="_blank" rel="noreferrer">
            <span className="project-linkedin-mark" aria-hidden="true">in</span> LinkedIn <ArrowUpRight size={14} />
          </a>
          {project.relatedRepository && <a className="hero-button hero-button-secondary" href={project.relatedRepository.url} target="_blank" rel="noreferrer">{project.relatedRepository.label} <ArrowUpRight size={16} /></a>}
        </div>
      </div>
      {visualsAtTop && !project.hideCaseStudyPreview && projectPreview}
      {visualsAtTop && caseStudyFiguresSection}
      {project.evaluation && (
        <section className={`project-evaluation${paperLayout ? " project-evaluation--paper" : ""}`} aria-labelledby="project-evaluation-title">
          <div className="project-evaluation-heading">
            <p className={`eyebrow project-results-kicker${paperLayout ? " project-results-kicker--paper" : ""}`}>{project.evaluation.resultLabel}</p>
            <h2 id="project-evaluation-title">Evaluation.</h2>
            {paperLayout ? (
              <div className="project-evaluation-meta">
                <p><strong>Dataset</strong><span>{project.evaluation.dataset}</span></p>
                <p><strong>Test protocol</strong><span>{project.evaluation.testSet}</span></p>
              </div>
            ) : <><p>{project.evaluation.dataset}</p><p>{project.evaluation.testSet}</p></>}
          </div>
          {!paperLayout && <div className="project-metric-grid">
            {project.evaluation.metrics.map((metric) => (
              <div className="project-metric" key={metric.label}>
                <strong>{metric.value}</strong><span>{metric.label}</span>
              </div>
            ))}
          </div>}
          <div className="project-comparison-wrap">
            <h3>Model comparison</h3>
            <div className="project-comparison-scroll" tabIndex={0} aria-label="Scrollable model comparison table">
              <table className={`project-comparison${paperLayout ? " project-comparison--paper" : ""}`}>
                <thead><tr><th>Model</th>{comparisonLabels.map((label) => <th key={label}>{label}</th>)}{!paperLayout && <th>Notes</th>}</tr></thead>
                <tbody>{project.evaluation.models.map((model) => (
                  <tr key={model.name}>
                    <th scope="row">{model.name}</th>
                    {comparisonLabels.map((label) => <td key={label}>{model.metrics.find((metric) => metric.label === label)?.value ?? "—"}</td>)}
                    {!paperLayout && <td>{model.note}</td>}
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
          <p className="project-evaluation-takeaway">{paperLayout && <strong className="project-paper-label">Primary finding</strong>}{project.evaluation.takeaway}</p>
          <aside className="project-evaluation-caveats">
            <h3>{paperLayout ? "Limitations" : "Important limitations"}</h3>
            <ul>{project.evaluation.caveats.map((caveat) => <li key={caveat}>{caveat}</li>)}</ul>
            {project.evaluation.disclaimer && <p>{project.evaluation.disclaimer}</p>}
          </aside>
        </section>
      )}
      {!visualsAtTop && !project.caseStudyFiguresAfterImage && caseStudyFiguresSection}
      {project.architecture && (
        <section className={`project-architecture${project.architecture.layout ? ` project-architecture--${project.architecture.layout}` : ""}`} aria-labelledby="project-architecture-title">
          <div className="project-architecture-heading">
            <p className="eyebrow">System overview</p>
            <h2 id="project-architecture-title">How the pieces work together.</h2>
            <p>{project.architecture.summary}</p>
          </div>
          <div className="project-architecture-grid">
            {project.architecture.parts.map((part, index) => (
              <article className="project-architecture-card" key={part.title}>
                <span className="project-architecture-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{part.title}</h3>
                <p>{part.description}</p>
              </article>
            ))}
          </div>
          <aside className={`project-evaluation-caveats${project.architecture.layout === "workflow" ? " project-architecture-boundaries" : ""}`}>
            <h3>Data and operational boundaries</h3>
            <ul>{project.architecture.notes.map((note) => <li key={note}>{note}</li>)}</ul>
          </aside>
        </section>
      )}
      {!visualsAtTop && !project.hideCaseStudyPreview && projectPreview}
      {!visualsAtTop && project.caseStudyFiguresAfterImage && caseStudyFiguresSection}
    </main>
    <Footer />
  </div>;
}
