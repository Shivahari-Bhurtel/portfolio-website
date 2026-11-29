import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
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

  return <div className="site project-page">
    <Navbar />
    <main className="project-detail page-width">
      <Link className="project-back" to="/#projects"><ArrowLeft size={15} /> Back to selected work</Link>
      <div className="project-detail-copy">
        <p className="eyebrow">{project.id} — {project.category}</p>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
        <div className="project-detail-actions">
          <a className="hero-button hero-button-primary" href={project.github} target="_blank" rel="noreferrer">View source code <ArrowUpRight size={16} /></a>
          {project.relatedRepository && <a className="hero-button hero-button-secondary" href={project.relatedRepository.url} target="_blank" rel="noreferrer">{project.relatedRepository.label} <ArrowUpRight size={16} /></a>}
        </div>
      </div>
      <figure className="project-detail-image">
        <img src={`/images/projects/${project.image}`} alt={project.imageAlt} />
        <figcaption>{project.name} · Selected project</figcaption>
      </figure>
      <div className="project-detail-footer"><span className="eyebrow">A PROJECT BY SHIVAHARI BHURTEL</span><Link to="/#projects">Browse all projects <ArrowUpRight size={14} /></Link></div>
    </main>
    <Footer />
  </div>;
}
