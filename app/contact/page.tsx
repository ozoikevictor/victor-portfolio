import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Contact from "@/components/Contact";
import SectionAnimation from "@/components/SectionAnimation";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ozoike Victor Chibuike for software development projects, portfolio work, and collaboration.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <SectionAnimation>
        <Contact />
      </SectionAnimation>
    </PageShell>
  );
}
