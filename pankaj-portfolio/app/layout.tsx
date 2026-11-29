import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pankaj Kumar | Software Engineer",
  description:
    "Portfolio of Pankaj Kumar — Software Engineer specializing in React, TypeScript, frontend engineering, full-stack development, and AI-powered applications.",
  applicationName: "Pankaj Kumar Portfolio",
  keywords: [
    "Pankaj Kumar",
    "Software Engineer",
    "React Developer",
    "Frontend Engineer",
    "Full Stack Developer",
    "TypeScript",
    "Next.js",
    "AI Applications"
  ],
  openGraph: {
    title: "Pankaj Kumar | Software Engineer",
    description: "Building scalable web applications and AI-powered experiences.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
