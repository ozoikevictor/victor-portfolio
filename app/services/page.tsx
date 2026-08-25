import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Services from "@/components/Services";
import FAQ from "@/components/FAQ";
import HireCTA from "@/components/HireCTA";
import SectionAnimation from "@/components/SectionAnimation";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software development, frontend, backend, testing, UI and project improvement services by Ozoike Victor Chibuike.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <SectionAnimation>
        <Services />
      </SectionAnimation>
      <SectionAnimation>
        <FAQ />
      </SectionAnimation>
      <SectionAnimation>
        <HireCTA />
      </SectionAnimation>
    </PageShell>
  );
}
