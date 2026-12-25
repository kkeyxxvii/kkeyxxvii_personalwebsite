import Image from "next/image";
import Link from "next/link";
import PixelWave from "@/components/infra/PixelWave";
import KModel3D from "@/components/editorial/KModel3D";
import LocalTime from "@/components/LocalTime";
import Scene from "./Scene";

/* 01 · Hero. Oversized editorial headline (Pixel Wave on hover), the
   statement and two CTAs on the left; on the right a stage with the
   chrome K, the illustrated portrait, soft colour fields and small glass
   interface fragments that drift with the pointer at different depths. */
export default function Hero() {
  return (
    <Scene className="hx" pointer aria-labelledby="hero-heading">
      <div className="hx__field" aria-hidden="true">
        <span className="hx__blob hx__blob--a" /><span className="hx__blob hx__blob--b" />
        <span className="hx__blob hx__blob--c" /><span className="hx__blob hx__blob--d" />
      </div>

      <div className="wrap hx__grid">
        <div className="hx__copy">
          <p className="hx__status"><LocalTime /><span className="hx__sep" aria-hidden="true">/</span><span>Senior Product Designer II at Genea</span></p>
          <PixelWave as="h1" id="hero-heading" className="hx__h" lines={["Designing clarity", "in a world of complexity."]} />
          <p className="hx__lede">
            I&apos;m Kartikey, a Senior Product Designer II shaping thoughtful digital products, scalable design
            systems, and AI-powered experiences.
          </p>
          <div className="hx__ctas">
            <Link href="#work" className="btn btn--primary" data-magnetic>Explore my work <span aria-hidden="true">↓</span></Link>
            <Link href="/about" className="btn btn--secondary">More about me</Link>
          </div>
        </div>

        <div className="hx__stage" aria-hidden="true">
          <div className="hx__depth hx__depth--k">
            <KModel3D className="hx__k" />
            <Image src="/images/kkey-avatar.png" alt="" width={96} height={96} priority className="hx__avatar" />
          </div>

          <div className="hx__frag hx__frag--token lg lg--sm" style={{ ["--d" as string]: 1.4 }}>
            <span className="hx__sw" />
            <span className="frag__k">color.accent.aqua</span>
            <span className="frag__v tnum">#7CE3D2</span>
          </div>

          <div className="hx__frag hx__frag--toggle lg lg--sm" style={{ ["--d" as string]: 2.2 }}>
            <span className="frag__k">Door 04 · Lobby</span>
            <span className="frag__row"><span className="frag__state">Locked</span><span className="mini-toggle" /></span>
          </div>

          <div className="hx__frag hx__frag--note lg lg--sm" style={{ ["--d" as string]: 3 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" className="frag__cursor"><path d="M4 3l16 8-7 2-2 7z" fill="currentColor" /></svg>
            <span>Make the state obvious before it goes live.</span>
          </div>

          <div className="hx__frag hx__frag--chip lg lg--sm" style={{ ["--d" as string]: 1.8 }}>
            <span className="frag__dot" />Button / Primary · Hover
          </div>
        </div>
      </div>
    </Scene>
  );
}
