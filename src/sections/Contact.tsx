import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

const CONTACT_EMAIL = "bhurtelshivahari@gmail.com";

export default function Contact() {
  const [notice, setNotice] = useState("");
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const sender = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio message from ${sender}`);
    const body = encodeURIComponent(`From: ${sender}\n\n${message}`);
    setNotice("Your email app is opening with your message ready to send.");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }
  return <section id="contact" className="contact-section"><div className="page-width contact-layout section-inner">
    <div className="contact-content">
      <div className="contact-copy" data-reveal>
        <p>I’m always glad to connect with thoughtful people who are building useful things and using technology to make a meaningful difference.</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit} data-reveal>
        <label htmlFor="contact-email">Your email</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        <label htmlFor="contact-message">A little about it</label><textarea id="contact-message" name="message" rows={3} placeholder="What would you like to talk about?" required />
        <button type="submit">Prepare email <ArrowUpRight size={15} /></button><p className="form-notice" aria-live="polite">{notice}</p>
      </form>
    </div>
    <div className="contact-portrait-wrap" data-reveal>
      <picture className="contact-portrait">
        <source srcSet="/images/profile/contact-portrait.webp" type="image/webp" />
        <img src="/images/profile/contact-portrait.png" alt="Portrait of Shivahari Bhurtel" loading="eager" fetchPriority="low" decoding="async" width="856" height="752" />
      </picture>
      <span className="contact-portrait-caption">Shivahari Bhurtel <span>·</span> AI Engineer</span>
    </div>
  </div></section>;
}
