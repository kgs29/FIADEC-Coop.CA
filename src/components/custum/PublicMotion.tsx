"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect } from "react";
import type { ReactNode } from "react";

/** Smooth, hardware-friendly reading progress at the top of the public site. */
export function PublicScrollProgress() {
  const { scrollYProgress } = useScroll({ trackContentSize: true });
  const reduceMotion = useReducedMotion();
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  const scaleX = reduceMotion ? scrollYProgress : springProgress;

  return (
    <motion.div
      aria-hidden="true"
      className="fiadec-scroll-progress"
      style={{ scaleX }}
    />
  );
}

/** Cross-fade and slight vertical movement when navigating between public pages. */
export function PublicPageTransition({
  routeKey,
  children,
}: Readonly<{ routeKey: string; children: ReactNode }>) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={routeKey}
        className="fiadec-page-transition"
        initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(3px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -6, filter: "blur(2px)" }}
        transition={{ duration: reduceMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * One IntersectionObserver reveals public sections as they enter the viewport.
 * It also notices sections mounted after client-side route changes.
 */
export function PublicScrollReveals({ routeKey }: Readonly<{ routeKey: string }>) {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (reduceMotion) {
      root.classList.remove("fiadec-motion-ready");
      return;
    }

    root.classList.add("fiadec-motion-ready");

    const revealSelector = "[data-fiad-reveal]:not(.fiadec-revealed)";
    const observed = new WeakSet<HTMLElement>();
    let observer: IntersectionObserver | null = null;

    const revealAll = (elements: NodeListOf<HTMLElement>) => {
      elements.forEach((element) => element.classList.add("fiadec-revealed"));
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const element = entry.target as HTMLElement;
            element.classList.add("fiadec-revealed");
            observer?.unobserve(element);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
      );
    }

    const observeNewSections = () => {
      const elements = document.querySelectorAll<HTMLElement>(revealSelector);
      if (!observer) {
        revealAll(elements);
        return;
      }

      elements.forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        observer?.observe(element);
      });
    };

    observeNewSections();

    const mutations = new MutationObserver(observeNewSections);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer?.disconnect();
      root.classList.remove("fiadec-motion-ready");
    };
  }, [routeKey]);

  return null;
}
