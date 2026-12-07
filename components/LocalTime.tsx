"use client";

import { useEffect, useState } from "react";

/* Kartikey's local time in Ahmedabad, refreshed every 30s. Renders the
   label alone on the server so the markup never mismatches. */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className={`status ${className}`.trim()}>
      <i aria-hidden="true" />Ahmedabad, India{now && <> · <time className="tnum">{now}</time> IST</>}
    </span>
  );
}
