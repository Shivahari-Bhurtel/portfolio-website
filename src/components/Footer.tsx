const links = [
  { label: "GitHub", href: "https://github.com/Shivahari-Bhurtel" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shivahari-bhurtel-886118359/" },
  { label: "Email", href: "mailto:bhurtelshivahari@gmail.com" },
];

export default function Footer() {
  return <footer className="site-footer"><div className="page-width footer-inner"><a className="wordmark" href="#home">shivahari<span>®</span></a><nav aria-label="Social links">{links.map((link) => <a key={link.label} href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">{link.label}</a>)}</nav></div></footer>;
}
