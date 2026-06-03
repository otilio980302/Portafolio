"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import { projectCategories } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProjectCategory } from "@/types";

type ActiveCategory = "Todos" | ProjectCategory;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("Todos");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Todos") {
      return projects;
    }

    return projects.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="proyectos" className="animate-section bg-graphite py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Proyectos destacados"
          title="Casos orientados a APIs, automatización, trazabilidad y sistemas internos."
          description="Cada proyecto refleja una forma concreta de resolver problemas de negocio mediante backend sólido, bases de datos bien trabajadas e interfaces útiles."
        />

        <div className="mt-8 flex flex-wrap gap-2" role="list" aria-label="Filtrar proyectos por categoría">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`rounded-md border px-4 py-2 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                  isActive
                    ? "border-signal bg-signal text-ink shadow-[0_12px_32px_rgba(79,209,197,0.18)]"
                    : "border-white/12 bg-white/[0.045] text-muted hover:-translate-y-0.5 hover:border-signal/35 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6">
          {filteredProjects.map((project) => (
            <Card
              key={project.name}
              className="group p-6 transition duration-300 hover:-translate-y-1 hover:border-signal/35 hover:bg-white/[0.065] hover:shadow-[0_28px_90px_rgba(0,0,0,0.38)] md:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.categories.map((category) => (
                      <Badge key={category} tone="cyan">
                        {category}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-2xl font-semibold tracking-normal text-white transition duration-200 group-hover:text-[#dffdfa]">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#c8d0d8]">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <Badge key={technology} tone="neutral">
                        {technology}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <ProjectDetail label="Problema" text={project.problem} />
                  <ProjectDetail label="Solución" text={project.solution} />
                  <ProjectDetail label="Resultado" text={project.result} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectDetail({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-ink/45 p-5 transition duration-200 group-hover:border-white/16">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">{label}</p>
      <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
    </div>
  );
}
