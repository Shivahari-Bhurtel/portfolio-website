import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** One scoped GSAP timeline system; CSS leaves all content visible without JS or under reduced motion. */
export function useEditorialMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro.from(".hero-kicker", { y: 8, autoAlpha: 0, duration: 0.3 })
          .from(".title-line > span", { yPercent: 110, duration: 0.5, stagger: 0.06 }, "-=0.12")
          .from(".hero-lead, .hero-actions", { y: 10, autoAlpha: 0, duration: 0.38, stagger: 0.08 }, "-=0.18");

        gsap.to(".hero-video", {
          scale: 1.12,
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.25 },
        });
        gsap.to(".hero-copy", {
          yPercent: -12,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.25 },
        });

        gsap.utils.toArray<HTMLElement>(
          "#about, #writing",
        ).forEach((section) => {
          gsap.fromTo(section, { autoAlpha: 0.65 }, {
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 92%",
              end: "top 64%",
              scrub: 0.2,
            },
          });
          if (section.id !== "about") {
            gsap.fromTo(section, { autoAlpha: 1 }, {
              autoAlpha: 0.65,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: section,
                start: "bottom 65%",
                end: "bottom 12%",
                scrub: 0.2,
              },
            });
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          const focusSectionReveal = element.closest("#skills") !== null;
          const revealDelay = Number(element.dataset.revealDelay) || 0;
          gsap.fromTo(element,
            { y: focusSectionReveal ? 24 : 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, delay: revealDelay, duration: focusSectionReveal ? 0.65 : 0.52, ease: "power2.out", clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: element, start: focusSectionReveal ? "top 94%" : "top 88%", once: true } },
          );
        });

        gsap.utils.toArray<HTMLElement>(".skills-stack-list li").forEach((item, index) => {
          const progress = item.querySelector<HTMLElement>(".skills-stack-meter > span");
          if (!progress) return;

          gsap.fromTo(progress, { scaleX: 0 }, {
            scaleX: 1,
            delay: Math.min(index * 0.04, 0.4),
            duration: 0.88,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: item, start: "top 94%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".timeline-project").forEach((project) => {
          const media = project.querySelector<HTMLElement>(".project-media");
          const mediaInner = media?.querySelector<HTMLElement>(".project-media-inner");

          if (mediaInner) {
            gsap.fromTo(mediaInner, { yPercent: -1.4 }, {
              yPercent: 1.4,
              ease: "none",
              scrollTrigger: {
                trigger: project,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.25,
              },
            });
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.fromTo(element, { yPercent: -3 }, {
            yPercent: 3, ease: "none",
            scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.25 },
          });
        });

        // Strong vertical slide and fade across each section boundary.
        // The hero-to-about transition remains untouched.
        const sectionTransitions = [
          [".about-layout", ".skills-page", "#skills"],
          [".skills-page", "#projects .section-inner", "#projects"],
          ["#projects .section-inner", ".certificates-section .section-inner", "#certificates"],
          [".certificates-section .section-inner", ".writing-section .section-inner", "#writing"],
          [".writing-section .section-inner", ".contact-section .contact-layout", "#contact"],
          [".contact-section .contact-layout", ".site-footer .footer-inner", ".site-footer"],
        ] as const;

        sectionTransitions.forEach(([outgoingSelector, incomingSelector, triggerSelector]) => {
          const outgoing = document.querySelector<HTMLElement>(outgoingSelector);
          const incoming = document.querySelector<HTMLElement>(incomingSelector);
          const trigger = document.querySelector<HTMLElement>(triggerSelector);
          if (!outgoing || !incoming || !trigger) return;

          const transition = gsap.timeline({
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "top 42%",
              scrub: 0.25,
            },
          });
          transition.fromTo(outgoing,
            { y: 0, autoAlpha: 1 },
            { y: -220, autoAlpha: 0, ease: "none", immediateRender: false },
            0,
          );
          transition.fromTo(incoming,
            { y: 260, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              ease: "none",
              immediateRender: false,
            },
            0,
          );
        });

      });
      return () => context.revert();
    });

    return () => media.revert();
  }, []);
}
