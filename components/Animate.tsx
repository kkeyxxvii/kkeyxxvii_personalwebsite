"use client";

/* Shared entrance wrappers, on the native motion module (lib/motion).
   Same exports and props as before, so call sites are unchanged.
   Stagger is done by giving each item its own delay rather than by
   parent variants, which the native module deliberately does not have. */

import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { motion, type Target } from "@/lib/motion";

const EASE = [0.22, 1, 0.36, 1];

export function PageTransition({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
      {children}
    </motion.div>
  );
}

export function FadeUp({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

export function ScrollReveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ── Staggered groups ───────────────────────────────────── */
type ItemProps = { children: ReactNode; className?: string; delay?: number; inView?: boolean };

function stagger(children: ReactNode, first: number, step: number, inView: boolean) {
  let i = 0;
  return Children.map(children, (child) =>
    isValidElement(child)
      ? cloneElement(child as ReactElement<ItemProps>, { delay: first + step * i++, inView })
      : child,
  );
}

function Item({ children, className, delay = 0, inView = false, grid = false }: ItemProps & { grid?: boolean }) {
  const from: Target = grid ? { opacity: 0, y: 22, scale: 0.98 } : { opacity: 0, y: 16 };
  const to: Target = grid ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0 };
  const t = { duration: grid ? 0.55 : 0.5, delay, ease: EASE };
  return inView ? (
    <motion.div className={className} initial={from} whileInView={to} viewport={{ once: true, margin: "-40px" }} transition={t}>
      {children}
    </motion.div>
  ) : (
    <motion.div className={className} initial={from} animate={to} transition={t}>
      {children}
    </motion.div>
  );
}

export function StaggerList({ children, className, delayChildren = 0.25, staggerChildren = 0.06 }: {
  children: ReactNode; className?: string; delayChildren?: number; staggerChildren?: number;
}) {
  return <div className={className}>{stagger(children, delayChildren, staggerChildren, false)}</div>;
}
export function StaggerItem(props: ItemProps) {
  return <Item {...props} />;
}

export function StaggerGrid({ children, className, delayChildren = 0.3, staggerChildren = 0.07 }: {
  children: ReactNode; className?: string; delayChildren?: number; staggerChildren?: number;
}) {
  return <div className={className}>{stagger(children, delayChildren, staggerChildren, false)}</div>;
}
export function StaggerGridItem(props: ItemProps) {
  return <Item {...props} grid />;
}

export function ScrollStaggerGrid({ children, className, staggerChildren = 0.07 }: {
  children: ReactNode; className?: string; staggerChildren?: number;
}) {
  return <div className={className}>{stagger(children, 0, staggerChildren, true)}</div>;
}
export function ScrollStaggerItem(props: ItemProps) {
  return <Item {...props} grid inView />;
}
