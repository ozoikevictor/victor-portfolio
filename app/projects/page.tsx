import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Projects from "@/components/Projects";
import WorkProcess from "@/components/WorkProcess";
import SectionAnimation from "@/components/SectionAnimation";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore projects by Ozoike Victor Chibuike, including CRISPRUN and VENDORAQ, an ongoing buying-and-selling platform.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <SectionAnimation>
        <Projects />
      </SectionAnimation>
      <SectionAnimation>
        <WorkProcess />
      </SectionAnimation>
    </PageShell>
  );
}
