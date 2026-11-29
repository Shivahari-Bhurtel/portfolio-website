import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type TypewriterTextProps = {
  text: string;
  delay?: number;
  speed?: number;
};

function TypewriterText({ text, delay = 500, speed = 28 }: TypewriterTextProps) {
  const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [visibleText, setVisibleText] = useState(() => reducedMotion ? text : "");
  const [isTyping, setIsTyping] = useState(() => !reducedMotion);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timeoutId: number;
    let index = 0;
    const typeNextCharacter = () => {
      index += 1;
      setVisibleText(text.slice(0, index));
      if (index < text.length) timeoutId = window.setTimeout(typeNextCharacter, speed);
      else setIsTyping(false);
    };

    timeoutId = window.setTimeout(typeNextCharacter, delay);
    return () => window.clearTimeout(timeoutId);
  }, [delay, speed, text]);

  return (
    <span className={`typewriter${isTyping ? " is-typing" : ""}`}>
      <span className="typewriter-measure" aria-hidden="true">{text}</span>
      <span className="typewriter-visual" aria-hidden="true">{visibleText}</span>
    </span>
  );
}

export default function Dashboard() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!video) return;

    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }
      try {
        const playback = video.play();
        if (playback && typeof playback.catch === "function") void playback.catch(() => undefined);
      } catch {
        // Browsers can reject autoplay synchronously; the poster remains visible.
      }
    };

    syncPlayback();
    if (typeof motionPreference.addEventListener === "function") {
      motionPreference.addEventListener("change", syncPlayback);
    } else {
      motionPreference.addListener(syncPlayback);
    }
    return () => {
      if (typeof motionPreference.removeEventListener === "function") {
        motionPreference.removeEventListener("change", syncPlayback);
      } else {
        motionPreference.removeListener(syncPlayback);
      }
      video.pause();
    };
  }, []);

  return (
    <section id="home" className="hero cinematic-hero section-shell">
      <div className="hero-video-layer" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-video"
          loop
          muted
          playsInline
          preload="metadata"
          poster="/videos/network-poster.jpg"
          aria-hidden="true"
        >
          <source src="/videos/network-hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-grid page-width">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">ML · DL · LLMs · GenAI</p>
          <h1 className="hero-title" aria-label="Shivahari Bhurtel">
            <span className="title-line"><span className="hero-name-line">SHIVAHARI</span></span>
            <span className="title-line"><span className="hero-name-line">BHURTEL</span></span>
          </h1>
          <p className="hero-lead" aria-label="Building intelligent systems. Exploring what’s possible.">
            <TypewriterText text="Building intelligent systems. Exploring what’s possible." />
          </p>
          <div className="hero-actions">
            <a className="hero-button hero-button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="hero-button hero-button-secondary" href="#contact">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}
