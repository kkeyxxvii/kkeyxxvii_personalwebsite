import type { CSSProperties } from "react";

/* A reserved frame for the signature portrait.
   The character imagery is not produced yet, so every slot shows a
   neutral, clearly labelled placeholder rather than an invented face.
   Drop a real image in later by passing `src` (any file in /public). */
export default function Portrait({
  pose, ratio = "4 / 5", src, alt = "", className = "", parallax, tone = "light",
}: {
  pose: string;              // which composition belongs here, e.g. "Hero · editorial portrait"
  ratio?: string;
  src?: string;
  alt?: string;
  className?: string;
  parallax?: number;         // optional drift speed for the gentle parallax
  tone?: "light" | "dark";
}) {
  return (
    <figure
      className={`portrait portrait--${tone} ${className}`}
      style={{ aspectRatio: ratio } as CSSProperties}
      data-parallax={parallax}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="portrait__img" loading="lazy" />
      ) : (
        <div className="portrait__ph" role="img" aria-label={`Placeholder for a portrait: ${pose}`}>
          <svg viewBox="0 0 100 125" className="portrait__sil" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
            <circle cx="50" cy="44" r="17" />
            <path d="M14 125c2-26 16-42 36-42s34 16 36 42" />
          </svg>
          <span className="portrait__tag">Portrait · {pose}</span>
          <span className="portrait__note">Image to come</span>
        </div>
      )}
    </figure>
  );
}
