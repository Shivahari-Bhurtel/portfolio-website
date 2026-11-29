import { projects } from "../data/projects.ts";
import ProjectItem from "../components/ProjectItem.tsx";

export default function Projects() {
  return (
    <section id="projects" className="projects-section archive-section">
      <div className="page-width section-inner">
        <div className="section-heading" data-reveal>
          <div><h2>Things I’ve<br /><em>been building.</em></h2></div>
          <p className="section-summary">Practical projects exploring computer vision, predictive modeling, and applied AI.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectItem
              key={project.id}
              project={project}
              total={projects.length}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
