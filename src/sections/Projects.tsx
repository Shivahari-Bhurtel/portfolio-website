import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects.ts";
import ProjectItem from "../components/ProjectItem.tsx";

export default function Projects() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [completedProjectIds, setCompletedProjectIds] = useState<Set<string>>(() => new Set());
  const activeProjectIdRef = useRef<string | null>(null);
  const completedProjectIdsRef = useRef(new Set<string>());

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const rows = Array.from(timeline.querySelectorAll<HTMLElement>(".timeline-project"));
    let frame = 0;

    const updateTimeline = () => {
      frame = 0;
      const timelineBounds = timeline.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const progress = timelineBounds.height > 0
        ? Math.max(0, Math.min(1, (viewportCenter - timelineBounds.top) / timelineBounds.height))
        : 0;
      progressRef.current?.style.setProperty("--timeline-progress", progress.toFixed(3));

      const activationRange = Math.max(90, window.innerHeight * 0.18);
      let closestRow: HTMLElement | null = null;
      let closestDistance = Number.POSITIVE_INFINITY;

      for (const row of rows) {
        const bounds = row.getBoundingClientRect();
        if (bounds.bottom < viewportCenter - activationRange || bounds.top > viewportCenter + activationRange) continue;
        const rowCenter = bounds.top + bounds.height * 0.5;
        const distance = Math.abs(rowCenter - viewportCenter);
        if (distance < closestDistance) {
          closestRow = row;
          closestDistance = distance;
        }
      }

      const nextActiveId = closestRow?.dataset.projectId;
      if (nextActiveId) {
        if (activeProjectIdRef.current !== nextActiveId) {
          activeProjectIdRef.current = nextActiveId;
          setActiveProjectId(nextActiveId);
        }
        if (!completedProjectIdsRef.current.has(nextActiveId)) {
          const next = new Set(completedProjectIdsRef.current);
          next.add(nextActiveId);
          completedProjectIdsRef.current = next;
          setCompletedProjectIds(next);
        }
      }
    };

    const requestTimelineUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateTimeline);
    };

    requestTimelineUpdate();
    window.addEventListener("scroll", requestTimelineUpdate, { passive: true });
    window.addEventListener("resize", requestTimelineUpdate);

    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(requestTimelineUpdate);
    resizeObserver?.observe(timeline);

    return () => {
      window.removeEventListener("scroll", requestTimelineUpdate);
      window.removeEventListener("resize", requestTimelineUpdate);
      resizeObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="projects" className="projects-section archive-section">
      <div className="page-width section-inner">
        <div className="section-heading" data-reveal>
          <div><h2>Projects</h2></div>
          <p className="section-summary">Practical projects exploring computer vision, predictive modeling, and applied AI.</p>
        </div>
        <div className="projects-timeline" ref={timelineRef}>
          <span className="projects-timeline-track" aria-hidden="true">
            <span className="projects-timeline-progress" ref={progressRef} />
          </span>
          <ol className="projects-timeline-list" aria-label="Selected projects">
            {projects.map((project, index) => (
              <ProjectItem
                key={project.id}
                project={project}
                total={projects.length}
                index={index}
                isActive={activeProjectId === project.id}
                isComplete={completedProjectIds.has(project.id)}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
