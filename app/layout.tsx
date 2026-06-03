import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://otiliomercedes.dev"),
  title: "Otilio Mercedes | Backend & Full Stack Developer",
  description:
    "Desarrollador backend/full stack con 9+ años de experiencia especializado en .NET, SQL Server, Azure, APIs, automatización, integraciones y aplicaciones web con React y Next.js.",
  keywords: [
    "Otilio Mercedes",
    ".NET",
    "C#",
    "SQL Server",
    "Azure",
    "React",
    "Next.js",
    "backend developer",
    "full stack developer",
    "ASP.NET Core",
    "REST APIs",
    "automatización",
    "integraciones",
    "SQL Server optimization",
    "Azure Functions",
  ],
  openGraph: {
    title: "Otilio Mercedes | Backend & Full Stack Developer",
    description:
      "Desarrollador backend/full stack con 9+ años de experiencia en APIs, sistemas internos, automatizaciones, integraciones y aplicaciones web modernas.",
    type: "website",
    locale: "es_DO",
    images: [
      {
        url: "/images/backend-operations-hero.png",
        width: 1200,
        height: 900,
        alt: "Dashboard profesional de operaciones backend, APIs e integraciones cloud",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Otilio Mercedes | Backend & Full Stack Developer",
    description:
      "Desarrollador backend/full stack con 9+ años de experiencia en APIs, automatización, integraciones y sistemas internos.",
    images: ["/images/backend-operations-hero.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
