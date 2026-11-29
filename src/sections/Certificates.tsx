import { useEffect, useRef } from "react";
import { certificates } from "../data/certificate";
import CertificateCard from "../components/CertificateCard.tsx";

export default function Certificates() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const updateCardAngles = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = grid.getBoundingClientRect();
        const center = bounds.left + bounds.width / 2;
        const halfWidth = Math.max(bounds.width / 2, 1);

        grid.querySelectorAll<HTMLElement>(".certificate-item").forEach((card) => {
          const cardBounds = card.getBoundingClientRect();
          const position = Math.max(-1, Math.min(1, (cardBounds.left + cardBounds.width / 2 - center) / halfWidth));
          card.style.setProperty("--certificate-angle", reducedMotion.matches ? "0deg" : `${position * -8}deg`);
          card.style.setProperty("--certificate-scale", reducedMotion.matches ? "1" : `${1 - Math.abs(position) * 0.04}`);
        });
      });
    };

    updateCardAngles();
    grid.addEventListener("scroll", updateCardAngles, { passive: true });
    window.addEventListener("resize", updateCardAngles, { passive: true });
    reducedMotion.addEventListener("change", updateCardAngles);
    return () => {
      cancelAnimationFrame(frame);
      grid.removeEventListener("scroll", updateCardAngles);
      window.removeEventListener("resize", updateCardAngles);
      reducedMotion.removeEventListener("change", updateCardAngles);
    };
  }, []);

  return (
    <section id="certificates" className="certificates-section">
      <div className="page-width section-inner">
        <div className="section-heading certificate-heading" data-reveal>
          <div><h2>Proof of<br /><em>practice.</em></h2></div>
          <p className="section-summary">Courses and credentials collected along the way. The learning continues beyond the certificate.</p>
        </div>
        <div className="certificates-grid" ref={gridRef}>
            {certificates.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
        </div>
      </div>
    </section>
  );
}
