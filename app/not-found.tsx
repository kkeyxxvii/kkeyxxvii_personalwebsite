import Link from "next/link";
import { PageHeader } from "@/components/system";

export const metadata = { title: "Page not found | Kartikey Panchal" };

export default function NotFound() {
  return (
    <div className="page-q">
      <PageHeader
        meta={["404", "Not found"]}
        title={<>This page took a <span className="heat-text">different path.</span></>}
        lede="The link may be old, or the case study may have moved. The work itself is one click away."
        aside={
          <div className="ds-actions" style={{ marginTop: 0 }}>
            <Link href="/" className="btn btn--primary">See the work</Link>
            <Link href="/contact" className="btn btn--secondary">Get in touch</Link>
          </div>
        }
      />
    </div>
  );
}
