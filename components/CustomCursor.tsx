"use client";

import { FC, useEffect, useRef, useState } from "react";

interface Position {
  x: number;
  y: number;
}

interface SmoothCursorProps {
  cursor?: React.ReactNode;
  springConfig?: {
    damping: number;
    stiffness: number;
    mass: number;
    restDelta: number;
  };
}

const DESKTOP_POINTER_QUERY = "(any-hover: hover) and (any-pointer: fine)";

function isTrackablePointer(pointerType: string) {
  return pointerType !== "touch";
}

const DefaultCursorSVG: FC<{ color?: string }> = ({ color = "var(--ink)" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={50}
      height={54}
      viewBox="0 0 50 54"
      fill="none"
      style={{ scale: 0.5 }}
    >
      <g filter="url(#filter0_d_91_7928)">
        <path
          d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6939 44.8902 43.5215 42.9759 42.6817 41.1495Z"
          fill={color}
        />
      </g>
      <defs>
        <filter
          id="filter0_d_91_7928"
          x={0.602397}
          y={0.952444}
          width={49.0584}
          height={52.428}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy={2.25825} />
          <feGaussianBlur stdDeviation={2.25825} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_91_7928"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_91_7928"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

export function SmoothCursor({
  cursor = <DefaultCursorSVG />,
  springConfig = { damping: 45, stiffness: 400, mass: 1, restDelta: 0.001 },
}: SmoothCursorProps) {
  const node = useRef<HTMLDivElement>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_POINTER_QUERY);
    const updateEnabled = () => {
      setIsEnabled(mediaQuery.matches);
      if (!mediaQuery.matches) setIsVisible(false);
    };
    updateEnabled();
    mediaQuery.addEventListener("change", updateEnabled);
    return () => mediaQuery.removeEventListener("change", updateEnabled);
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    /* A damped spring per channel, stepped on requestAnimationFrame —
       the same stiffness and damping the cursor always used, without a
       motion library. Rotation and scale use their own, looser springs. */
    const channels = {
      x:   { pos: 0, vel: 0, to: 0, k: springConfig.stiffness, c: springConfig.damping },
      y:   { pos: 0, vel: 0, to: 0, k: springConfig.stiffness, c: springConfig.damping },
      rot: { pos: 0, vel: 0, to: 0, k: 300, c: 60 },
      sc:  { pos: 1, vel: 0, to: 1, k: 500, c: 35 },
    };
    const mass = springConfig.mass;
    let last = { x: 0, y: 0, t: performance.now() };
    let prevAngle = 0, turned = 0, first = true;
    let scaleTimer: ReturnType<typeof setTimeout> | null = null;
    let frame = 0, prevTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 1 / 30);
      prevTime = now;
      for (const ch of Object.values(channels)) {
        const a = (ch.k * (ch.to - ch.pos) - ch.c * ch.vel) / mass;
        ch.vel += a * dt;
        ch.pos += ch.vel * dt;
      }
      const el = node.current;
      if (el) {
        el.style.transform =
          `translate(${channels.x.pos}px, ${channels.y.pos}px) translate(-50%, -50%) rotate(${channels.rot.pos}deg) scale(${channels.sc.pos})`;
      }
      const resting = Object.values(channels).every(
        (ch) => Math.abs(ch.to - ch.pos) < springConfig.restDelta && Math.abs(ch.vel) < springConfig.restDelta,
      );
      frame = resting ? 0 : requestAnimationFrame(step);   // idle until the pointer moves
    };
    const wake = () => {
      if (!frame) { prevTime = performance.now(); frame = requestAnimationFrame(step); }
    };

    const onMove = (e: PointerEvent) => {
      if (!isTrackablePointer(e.pointerType)) return;
      setIsVisible(true);
      if (first) {
        // Start where the pointer is, not sliding in from the corner.
        channels.x.pos = channels.x.to = e.clientX;
        channels.y.pos = channels.y.to = e.clientY;
        first = false;
      }
      const now = performance.now();
      const dt = now - last.t;
      const vx = dt > 0 ? (e.clientX - last.x) / dt : 0;
      const vy = dt > 0 ? (e.clientY - last.y) / dt : 0;
      last = { x: e.clientX, y: e.clientY, t: now };

      channels.x.to = e.clientX;
      channels.y.to = e.clientY;

      if (Math.hypot(vx, vy) > 0.1) {
        const angle = Math.atan2(vy, vx) * (180 / Math.PI) + 90;
        let diff = angle - prevAngle;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        turned += diff;
        channels.rot.to = turned;
        prevAngle = angle;
        channels.sc.to = 0.95;
        if (scaleTimer) clearTimeout(scaleTimer);
        scaleTimer = setTimeout(() => { channels.sc.to = 1; wake(); }, 150);
      }
      wake();
    };

    document.body.style.cursor = "none";
    document.documentElement.classList.add("custom-cursor-active");
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.body.style.cursor = "auto";
      document.documentElement.classList.remove("custom-cursor-active");
      cancelAnimationFrame(frame);
      if (scaleTimer) clearTimeout(scaleTimer);
    };
  }, [isEnabled, springConfig.stiffness, springConfig.damping, springConfig.mass]);

  if (!isEnabled) return null;

  return (
    <div
      ref={node}
      aria-hidden="true"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: 99999,
        pointerEvents: "none",
        willChange: "transform",
        opacity: isVisible ? 1 : 0,
        transition: "opacity 150ms linear",
      }}
    >
      {cursor}
    </div>
  );
}

export default function CustomCursor() {
  const [isHovering, setIsHovering]   = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest(
        "a, button, [role='button'], input, textarea, select, label"
      );
      if (el) {
        setIsHovering(true);
        setCursorLabel(el.getAttribute("data-cursor") ?? null);
      }
    };
    const onOut = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest(
        "a, button, [role='button'], input, textarea, select, label"
      );
      if (el) {
        setIsHovering(false);
        setCursorLabel(null);
      }
    };
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout",  onOut,  { passive: true });
    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout",  onOut);
    };
  }, []);

  const cursorNode = cursorLabel ? (
    /* Pill label cursor — replaces arrow on data-cursor elements */
    <div style={{
      background:     "#F5C842",
      color:          "#1a1a1a",
      borderRadius:   "100px",
      padding:        "10px 22px",
      fontSize:       "13px",
      fontWeight:     500,
      whiteSpace:     "nowrap",
      fontFamily:     "var(--font-geist-sans), sans-serif",
      letterSpacing:  "0.01em",
      pointerEvents:  "none",
    }}>
      {cursorLabel}
    </div>
  ) : (
    <DefaultCursorSVG color={isHovering ? "#2b59ff" : "var(--ink)"} />
  );

  return <SmoothCursor cursor={cursorNode} />;
}
