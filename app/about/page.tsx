import type { Metadata } from "next";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certificates from "@/components/Certificates";
import GithubCalendar from "@/components/GithubCalendar";
import PageShell from "@/components/PageShell";
import SectionAnimation from "@/components/SectionAnimation";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Ozoike Victor Chibuike, a Computer Science student, full stack developer, and software tester.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <SectionAnimation>
        <About />
      </SectionAnimation>
      <SectionAnimation>
        <Skills />
      </SectionAnimation>
      <SectionAnimation>
        <Certificates />
      </SectionAnimation>
      <SectionAnimation>
        <GithubCalendar />
      </SectionAnimation>
    </PageShell>
  );
}
