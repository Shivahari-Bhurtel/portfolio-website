export interface Project {
  /** Display number, e.g. "01" */
  id: string;
  /** Project name */
  name: string;
  /** Short category label, e.g. "Computer Vision" */
  category: string;
  /** 1-3 sentence description */
  description: string;
  /** GitHub repository URL */
  github: string;
  /** Optional related repository URL */
  relatedRepository?: { label: string; url: string };
  /** Technologies and methods shown in the project overview */
  technologies?: string[];
  /** Evidence-backed evaluation details for projects with reported results. */
  evaluation?: {
    presentation?: "paper";
    resultLabel: string;
    cardNote: string;
    /** Optional ordering for the two metrics shown on the overview card. */
    cardMetricOrder?: string[];
    dataset: string;
    testSet: string;
    metrics: { label: string; value: string; cardValue?: string }[];
    models: {
      name: string;
      metrics: { label: string; value: string }[];
      note: string;
    }[];
    takeaway: string;
    caveats: string[];
    disclaimer?: string;
  };
  /** Architecture summary for projects with multiple connected system flows. */
  architecture?: {
    layout?: "workflow";
    summary: string;
    parts: { title: string; description: string }[];
    notes: string[];
  };
  /** Notebook plots included in the project case study. */
  caseStudyFigures?: {
    group: string;
    title: string;
    src: string;
    alt: string;
    caption: string;
    featured?: boolean;
  }[];
  /** Place notebook figures after the existing project preview image. */
  caseStudyFiguresAfterImage?: boolean;
  /** Keep case-study gallery visuals at a compact, consistent size. */
  compactCaseStudyFigures?: boolean;
  /** Place the project preview and figures before the findings section. */
  caseStudyVisualsBeforeEvaluation?: boolean;
  /** Hide the overview thumbnail when the case study already presents its own figures. */
  hideCaseStudyPreview?: boolean;
  /** Short evidence-based highlight shown on the project card. */
  highlight?: string;
  /** Live demo URL, or null if there isn't one */
  demo: string | null;
  /** Image filename inside public/images/projects/ */
  image: string;
  /** Optional WebP thumbnail filename inside public/images/projects/ */
  optimizedImage?: string;
  /** Optional front-card preview, separate from the case-study hero image. */
  cardPreview?: { image: string; optimizedImage?: string; alt: string };
  /** Alt text describing the image for accessibility */
  imageAlt: string;
}
