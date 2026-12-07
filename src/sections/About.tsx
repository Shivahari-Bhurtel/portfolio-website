import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="page-width about-layout section-inner">
        <div className="about-copy about-portrait" data-reveal>
          <picture>
            <source srcSet="/images/profile/about-portrait.webp" type="image/webp" />
            <img
              src="/images/profile/about-portrait.png"
              alt="Portrait of Shivahari Bhurtel"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width="500"
              height="500"
            />
          </picture>
        </div>
        <div className="about-bio" data-reveal>
          <p>I'm an aspiring AI Engineer focused on building intelligent systems and exploring how artificial intelligence can solve real-world problems. My interests span machine learning, deep learning, computer vision, natural language processing, and large language models, with a growing focus on AI engineering and the systems that bring models into practical use.</p>
          <p>I enjoy turning ideas into working applications—from experimenting with models and developing AI-powered tools to building systems around data, APIs, and intelligent workflows. I believe in learning by building, understanding the fundamentals, and pushing beyond what's already familiar. I'm continuously exploring, creating, and working toward building AI that is both meaningful and useful.</p>
          <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}
