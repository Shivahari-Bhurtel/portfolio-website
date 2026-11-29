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
        intro.from(".hero-kicker", { y: 12, autoAlpha: 0, duration: 0.55 })
          .from(".title-line > span", { yPercent: 110, duration: 0.85, stagger: 0.1 }, "-=0.2")
          .from(".hero-lead, .hero-actions", { y: 16, autoAlpha: 0, duration: 0.65, stagger: 0.12 }, "-=0.32");

        gsap.to(".hero-video", {
          scale: 1.12,
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to(".hero-copy", {
          yPercent: -12,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
        });

        gsap.utils.toArray<HTMLElement>(
          "#about, #writing, #contact",
        ).forEach((section) => {
          gsap.fromTo(section, { autoAlpha: 0.65 }, {
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 92%",
              end: "top 64%",
              scrub: 0.3,
            },
          });
          gsap.fromTo(section, { autoAlpha: 1 }, {
            autoAlpha: 0.65,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "bottom 65%",
              end: "bottom 12%",
              scrub: 0.3,
            },
          });
        });

        const focusSection = document.querySelector<HTMLElement>("#skills");
        const projectsSection = document.querySelector<HTMLElement>("#projects");
        if (focusSection && projectsSection) {
          const transition = gsap.timeline({
            scrollTrigger: {
              trigger: projectsSection,
              start: "top bottom",
              end: "top 55%",
              scrub: 0.35,
            },
          });
          transition.fromTo(focusSection, { autoAlpha: 1 }, { autoAlpha: 0.55, duration: 1, ease: "none" }, 0)
            .fromTo(projectsSection, { autoAlpha: 0.55 }, { autoAlpha: 1, duration: 1, ease: "none" }, 0);
        }

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          const focusSectionReveal = element.closest("#skills") !== null;
          const revealDelay = Number(element.dataset.revealDelay) || 0;
          gsap.fromTo(element,
            { y: focusSectionReveal ? 24 : 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, delay: revealDelay, duration: focusSectionReveal ? 0.65 : 0.52, ease: "power2.out", clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: element, start: focusSectionReveal ? "top 94%" : "top 88%", once: true } },
          );
        });

        gsap.utils.toArray<HTMLElement>(".projects-section .project-item").forEach((item) => {
          const image = item.querySelector<HTMLElement>(".project-media img");
          if (!image) return;

          gsap.fromTo(image, { scale: 1.07, yPercent: -1.5 }, {
            scale: 1,
            yPercent: 1.5,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              end: "top 44%",
              scrub: 0.65,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.fromTo(element, { yPercent: -3 }, {
            yPercent: 3, ease: "none",
            scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

      });
      return () => context.revert();
    });

    return () => media.revert();
  }, []);
}
