export interface Certificate {
  /** Unique number, used as the React list key */
  id: number;
  /** Name of the certificate / course */
  name: string;
  /** Issuing organization, e.g. "DeepLearning.AI / Coursera" */
  organization: string;
  /** Year completed, as a string e.g. "2026" */
  year: string;
  /** Public URL where anyone can verify this certificate */
  link: string;
  /** Label for credentials that link to the certificate file rather than a verification page */
  linkLabel?: string;
  /** Optional image filename inside public/images/certificates/ */
  image?: string;
  /** Optimized first-page image used for the scrolling card preview. */
  thumbnail?: string;
}
