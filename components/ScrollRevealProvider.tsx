"use client";

import { useEffect } from "react";

export function ScrollRevealProvider() {
  useEffect(() => {
    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      document.documentElement.classList.add("reduced-motion");
      return;
    }

    // Progressive enhancement: add reveal-ready to documentElement
    // If JS is disabled or fails, this class is absent, keeping everything visible
    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            // Reveal once per page visit, then stop observing
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    const observeElement = (el: Element) => {
      if (!el.classList.contains("is-revealed")) {
        // If element is already within visible viewport, reveal immediately
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("is-revealed");
        } else {
          observer.observe(el);
        }
      }
    };

    const observeAll = () => {
      const elements = document.querySelectorAll(
        "[data-reveal], [data-reveal-group]"
      );
      elements.forEach(observeElement);
    };

    observeAll();

    // MutationObserver to catch any dynamically mounted reveal elements
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const el = node as HTMLElement;
            if (el.hasAttribute("data-reveal") || el.hasAttribute("data-reveal-group")) {
              observeElement(el);
            }
            const children = el.querySelectorAll?.("[data-reveal], [data-reveal-group]");
            children?.forEach(observeElement);
          }
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Fast-scroll or hash navigation handler
    const handleHash = () => {
      if (typeof window !== "undefined" && window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
          const reveals = target.querySelectorAll(
            "[data-reveal], [data-reveal-group]"
          );
          reveals.forEach((el) => el.classList.add("is-revealed"));
        }
      }
    };

    window.addEventListener("hashchange", handleHash);
    const hashTimer = setTimeout(handleHash, 100);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("hashchange", handleHash);
      clearTimeout(hashTimer);
    };
  }, []);

  return null;
}
