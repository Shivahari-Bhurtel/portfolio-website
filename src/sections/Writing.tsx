import { ArrowUpRight } from "lucide-react";

const topics = [
  { number: "01", title: "Learning machine learning by making things", category: "LEARNING NOTES", status: "IN PROGRESS" },
  { number: "02", title: "Small experiments, clearer questions", category: "FIELD NOTES", status: "IN PROGRESS" },
  { number: "03", title: "What I’m discovering about AI tools", category: "AI & TOOLS", status: "IN PROGRESS" },
];

export default function Writing() {
  return (
    <section id="writing" className="writing-section">
      <div className="page-width section-inner">
        <div className="section-heading writing-heading" data-reveal>
          <div><h2>Thinking<br /><em>out loud.</em></h2></div>
          <p className="section-summary">A place for learning notes, questions, and the occasional idea that deserves a little more room.</p>
        </div>
        <div className="writing-list">
          {topics.map((topic) => <article className="writing-row" key={topic.number} data-reveal>
            <span className="writing-number">{topic.number}</span>
            <div className="writing-title"><span className="eyebrow">{topic.category}</span><h3>{topic.title}</h3></div>
            <span className="writing-status">{topic.status}</span>
            <ArrowUpRight className="writing-arrow" size={17} aria-hidden="true" />
          </article>)}
        </div>
        <p className="writing-footnote" data-reveal>Notes are being gathered here as I go. In the meantime, you can follow the work on <a href="https://github.com/Shivahari-Bhurtel" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>.</p>
      </div>
    </section>
  );
}
