import PasswordGate from "@/components/PasswordGate";

/* One gate for every Genea case study. They share a storage key, so
   unlocking one unlocks them all for the rest of the tab session. */
const GENEA_PASSWORD = "Kkeyxxvii270897";

export default function GeneaGate({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <PasswordGate
      password={GENEA_PASSWORD}
      storageKey="genea-unlocked"
      title={title}
      subtitle="This case study covers product work at Genea and is protected under a non-disclosure agreement. Enter the password to read, or connect with me directly for a personal walkthrough."
      contactHref="https://www.linkedin.com/in/kkeyxxvii"
    >
      {children}
    </PasswordGate>
  );
}
