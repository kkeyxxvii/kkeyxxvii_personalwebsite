"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/* Entrance motion for blocks of content. Native only.

   Rise   — plays on page load. Pure CSS, so it starts at first paint
            instead of waiting for JavaScript: no flash, no delayed hero.
   Reveal — plays the first time the block scrolls into view, using
            IntersectionObserver and the Web Animations API. Blocks are
            hidden by CSS only when the head script has confirmed motion
            is wanted, so reduced-motion visitors see everything at once.

   One rhythm everywhere: 640ms, a 12px lift, children 60–70ms apart. */

interface Props {
  as?: ElementType;
  targets?: "self" | "children";
  className?: string;
  style?: CSSProperties;
  /** ms before the first item moves */
  delay?: number;
  children?: ReactNode;
  id?: string;
  "aria-label"?: string;
}

export function Rise({ as = "div", targets = "self", className = "", style, delay = 0, children, ...rest }: Props) {
  return createElement(
    as,
    {
      ...rest,
      className: `${targets === "children" ? "rise-children" : "rise"} ${className}`.trim(),
      style: delay ? { ...style, ["--rise-delay" as string]: `${delay}ms` } : style,
    },
    children,
  );
}

export function Reveal({ as = "div", targets = "self", className, style, delay = 0, children, ...rest }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.hasAttribute("data-motion")) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const nodes = targets === "children" ? Array.from(el.children) : [el];
      el.setAttribute("data-shown", "");
      nodes.forEach((n, i) => {
        (n as HTMLElement).animate(
          [{ opacity: 0, transform: "translateY(var(--rise))" }, { opacity: 1, transform: "none" }],
          { duration: 560, delay: delay + i * 60, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
        );
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [targets, delay]);

  return createElement(as, { ...rest, ref, className, style, "data-reveal": targets }, children);
}
