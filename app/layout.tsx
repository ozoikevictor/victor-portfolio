import "./globals.css";
import type { Metadata } from "next";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://victor-portfolio.vercel.app"),
  title: {
    default: "Ozoike Victor Chibuike | Full Stack Engineer & Software Tester",
    template: "%s | Ozoike Victor Chibuike",
  },
  description:
    "View the professional portfolio of Ozoike Victor Chibuike, a full stack engineer, software tester, and computer science student building responsive web applications, AI-powered features, and polished user interfaces.",
  keywords: [
    "Ozoike Victor Chibuike",
    "Victor Ozoike",
    "Victor Chibuike",
    "Victor portfolio",
    "full stack engineer",
    "software tester",
    "React developer",
    "Next.js developer",
    "computer science student",
    "Nigeria developer",
  ],
  authors: [{ name: "Ozoike Victor Chibuike" }],
  creator: "Ozoike Victor Chibuike",
  publisher: "Ozoike Victor Chibuike",
  openGraph: {
    title: "Ozoike Victor Chibuike | Full Stack Engineer & Software Tester",
    description:
      "Explore Victor's portfolio, projects, software testing certificate, CV, and personal AI assistant.",
    url: "https://victor-portfolio.vercel.app",
    siteName: "Ozoike Victor Chibuike Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ozoike Victor Chibuike | Full Stack Engineer & Software Tester",
    description:
      "Explore Victor's portfolio, projects, software testing certificate, CV, and personal AI assistant.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
