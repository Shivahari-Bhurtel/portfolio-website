import type { Certificate } from "../types/certificate";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

interface CertificateCardProps { certificate: Certificate }

export default function CertificateCard({ certificate }: CertificateCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("dialog-open");
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.classList.remove("dialog-open"); };
  }, [isOpen]);
  return <article className="certificate-item" data-reveal>
    <div className="certificate-preview" role="button" tabIndex={0} onClick={() => setIsOpen(true)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setIsOpen(true); } }} aria-label={`Preview ${certificate.name}`}>
      {certificate.image ? <iframe aria-hidden="true" tabIndex={-1} src={`${certificate.image}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} title={`${certificate.name} certificate thumbnail`} loading="lazy" /> : <span>Certificate preview</span>}
      <span className="certificate-open">OPEN <ArrowUpRight size={14} /></span>
    </div>
    <div className="certificate-meta"><span className="eyebrow">{certificate.year} · {certificate.organization}</span><h3>{certificate.name}</h3><a href={certificate.link} target="_blank" rel="noreferrer">{certificate.linkLabel ?? "Verify credential"} <ArrowUpRight size={14} /></a></div>
    {isOpen && <div className="certificate-lightbox" role="dialog" aria-modal="true" aria-label={`${certificate.name} certificate preview`} onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}><div className="certificate-dialog"><button type="button" className="certificate-dialog-close" autoFocus onClick={() => setIsOpen(false)} aria-label="Close certificate preview">Close <span aria-hidden="true">×</span></button>{certificate.image && <iframe src={certificate.image} title={`${certificate.name} certificate`} />}</div></div>}
  </article>;
}
