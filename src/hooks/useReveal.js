import { useEffect, useRef, useState } from "react";

/**
 * Reveal-on-scroll primitive built on IntersectionObserver.
 *
 * Motion here is additive, never load-bearing: the element renders visible by
 * default (see the `[data-reveal]` rules in index.css), and we only opt into
 * the hidden->shown transition once we can actually observe intersection. If
 * JS never runs, or the user prefers reduced motion, content stays visible.
 *
 * Returns a ref to attach and a boolean once the element has entered view
 * (latched — it does not re-hide on scroll-out).
 *
 * @param {{ threshold?: number, rootMargin?: string, once?: boolean }} [options]
 */
export function useReveal({ threshold = 0.15, rootMargin = "0px 0px -10% 0px", once = true } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // No observer support or reduced motion: skip the animation entirely and
    // leave the element in its natural, visible state.
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    // Only now do we arm the reveal, so the CSS hidden default applies.
    node.setAttribute("data-reveal", "");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, visible];
}
