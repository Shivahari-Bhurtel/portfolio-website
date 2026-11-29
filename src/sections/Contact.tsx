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
    <div className="contact-copy" data-reveal><h2>Have a<br /><em>question?</em></h2><p>I’m always glad to meet thoughtful people building useful things. Drop a note and tell me what’s on your mind.</p><a href={`mailto:${CONTACT_EMAIL}`} className="text-link">{CONTACT_EMAIL} <ArrowUpRight size={15} /></a></div>
    <form className="contact-form" onSubmit={handleSubmit} data-reveal>
      <label htmlFor="contact-email">Your email</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      <label htmlFor="contact-message">A little about it</label><textarea id="contact-message" name="message" rows={4} placeholder="What would you like to talk about?" required />
      <button type="submit">Prepare email <ArrowUpRight size={15} /></button><p className="form-notice" aria-live="polite">{notice}</p>
    </form>
  </div></section>;
}
