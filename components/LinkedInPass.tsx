import Image from "next/image";
import { LINKEDIN } from "@/lib/site";
import { QR_PATH, QR_SIZE, QR_URL } from "./linkedinQr";

/* LinkedIn digital business card, rebuilt from the Apple Wallet pass:
   same grey pass, white card and QR. */
export default function LinkedInPass() {
  return (
    <section className="ab-li" aria-labelledby="li-h">
      <div className="ab-li__body">
        <p className="ab-li__k">Digital business card</p>
        <h2 id="li-h" className="ab-li__h">Scan to connect on LinkedIn.</h2>
        <p className="ab-li__p">
          Point your phone camera at the code to open my profile.
        </p>
        <div className="ab-li__ctas">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="sb sb--dark">Open LinkedIn</a>
        </div>
      </div>

      <div className="ab-li__pass" role="img" aria-label="LinkedIn business card for Kartikey Panchal, Senior Product Designer II at Genea, Ahmedabad, with a QR code to his profile">
        <Image src="/about/linkedin-logo.png" alt="" width={88} height={22} className="ab-li__logo" />
        <div className="ab-li__card">
          <Image src="/about/linkedin-avatar.png" alt="" width={56} height={56} className="ab-li__av" />
          <p className="ab-li__name">Kartikey Panchal</p>
          <p className="ab-li__role">Senior Product Designer II | Enterprise SaaS, AI &amp; Design Systems</p>
          <p className="ab-li__loc">Genea · Ahmedabad</p>
        </div>
        <a href={QR_URL} target="_blank" rel="noopener noreferrer" className="ab-li__qr" aria-label="Open the LinkedIn QR link">
          <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} shapeRendering="crispEdges" aria-hidden="true">
            <path d={QR_PATH} fill="#121212" />
          </svg>
        </a>
      </div>
    </section>
  );
}
