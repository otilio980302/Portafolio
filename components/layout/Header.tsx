"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function Header() {
  const [activeSection, setActiveSection] = useState(navItems[0]?.href ?? "#inicio");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => Boolean(section));

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(`#${visibleEntry.target.id}`);
        }
      },
      {
        rootMargin: "-24% 0px -62% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-ink/86 backdrop-blur-xl">
      <Container className="flex min-h-20 flex-col justify-center gap-4 py-4 md:flex-row md:items-center md:justify-between md:py-0">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="Ir al inicio">
          <span className="flex size-10 items-center justify-center rounded-md border border-signal/35 bg-signal/10 text-sm font-bold text-signal">
            OM
          </span>
          <span className="text-base font-semibold text-white transition group-hover:text-signal">Otilio Mercedes</span>
        </a>

        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href ? "page" : undefined}
              className={`rounded-md px-1 py-1 text-sm font-medium transition duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal ${
                activeSection === item.href ? "text-signal" : "text-muted"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button href="#contacto" className="hidden md:inline-flex" aria-label="Ir a contacto para hablar con Otilio">
          Hablemos
        </Button>
      </Container>
    </header>
  );
}
