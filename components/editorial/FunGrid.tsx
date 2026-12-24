"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import FilterBar from "@/components/FilterBar";
import PixelWave from "@/components/infra/PixelWave";
import DotField from "@/components/infra/DotField";
import Wordmark3D from "@/components/editorial/Wordmark3D";
import { useChatContext } from "@/components/ChatContext";

/* Fun — personal experiments. Deliberately looser than the work list:
   a dark playground of live, touchable tiles in a bento grid. */

type Tag = "Type" | "Interaction" | "AI" | "3D & Motion";
const TAGS: ("All" | Tag)[] = ["All", "Type", "Interaction", "AI", "3D & Motion"];

function Tile({ n, t, d, span, tag, show, className = "", children }: { n: string; t: string; d: string; span: string; tag: Tag; show: (t: Tag, n: string) => boolean; className?: string; children: ReactNode }) {
  if (!show(tag, n)) return null;
  return (
    <li className={`fun__tile fun__tile--${span} ${className}`} data-tag={tag}>
      <div className="fun__demo">{children}</div>
      <div className="fun__cap">
        <span className="fun__n tnum">{n}</span>
        <span className="fun__t">{t}</span>
        <span className="fun__d">{d}</span>
      </div>
    </li>
  );
}

function PixelPad() {
  return (
    <div className="fun-pixels" aria-hidden="true">
      {Array.from({ length: 12 * 7 }, (_, i) => <span key={i} />)}
    </div>
  );
}

function GlassLens() {
  return (
    <div className="fun-glass glow-room" aria-hidden="true">
      <span className="fun-glass__type">CLEAR</span>
      <span className="fun-glass__lens lg" />
    </div>
  );
}

function MotionBars() {
  return (
    <div className="fun-motion" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ "--i": i } as CSSProperties} />)}
    </div>
  );
}

function LockToggle() {
  const [locked, setLocked] = useState(true);
  return (
    <button type="button" className="fun-lock" data-locked={locked || undefined} onClick={() => setLocked((v) => !v)} aria-pressed={locked}>
      <span className="fun-lock__knob" aria-hidden="true" />
      <span className="fun-lock__label">{locked ? "Locked" : "Unlocked"}</span>
    </button>
  );
}

function AskKkey() {
  const { openChat } = useChatContext();
  return (
    <button type="button" className="fun-ai" onClick={openChat}>
      <span className="fun-ai__prompt">&gt; make this workflow simpler<i aria-hidden="true" /></span>
      <span className="fun-ai__cta">Try it with KKEY.AI ↗</span>
    </button>
  );
}

/* only: limit to these tile numbers (e.g. a Home preview). */
export default function FunGrid({ filters = false, only }: { filters?: boolean; only?: string[] }) {
  const [tag, setTag] = useState<"All" | Tag>("All");
  const show = (t: Tag, n: string) => (tag === "All" || tag === t) && (!only || only.includes(n));
  return (
    <>
    {filters && (
      <FilterBar label="Filter experiments" activeKey={tag}>
        {TAGS.map((t) => (
          <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>
        ))}
      </FilterBar>
    )}
    <ul className="fun">
      <Tile n="01" tag="Type" show={show} t="Interactive typography" d="Letters near the pointer switch to Geist Pixel." span="w2">
        <PixelWave as="p" className="fun-type" lines={["Hover", "the type."]} />
      </Tile>
      <Tile n="02" tag="Interaction" show={show} t="Liquid Glass" d="A lens that bends what's behind it." span="w1">
        <GlassLens />
      </Tile>
      <Tile n="03" tag="3D & Motion" show={show} t="3D logo explorations" d="KKEYXXVII in chrome, built from CSS layers." span="w1">
        <div className="fun-logo"><Wordmark3D size={30} depth={8} /></div>
      </Tile>
      <Tile n="04" tag="Type" show={show} t="Pixel Wave" d="Paint with the cursor; pixels fade back." span="w2">
        <PixelPad />
      </Tile>
      <Tile n="05" tag="Interaction" show={show} t="Creative coding" d="A dotted field that gives way and springs back." span="w2" className="fun__tile--bleed">
        <DotField className="fun-dots" />
      </Tile>
      <Tile n="06" tag="Interaction" show={show} t="Experimental UI" d="A door lock that changes shape, colour and word." span="w1">
        <LockToggle />
      </Tile>
      <Tile n="07" tag="AI" show={show} t="AI design experiments" d="Prompts as a design material." span="w2">
        <AskKkey />
      </Tile>
      <Tile n="08" tag="3D & Motion" show={show} t="Motion design" d="One easing curve, everywhere." span="w1">
        <MotionBars />
      </Tile>
    </ul>
    </>
  );
}
