import { techStack } from "@/data/techStack";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStackSection() {
  return (
    <section className="animate-section bg-ink py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1fr]">
          <SectionHeading
            eyebrow="Stack técnico"
            title="Herramientas con las que construyo software mantenible."
            description="El foco principal está en backend, datos, cloud e integraciones; el frontend se apoya en React y Next.js para interfaces modernas y claras."
          />

          <div className="grid gap-4">
            {techStack.map((category) => (
              <div
                key={category.title}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-signal/30 hover:bg-white/[0.06]"
              >
                <h3 className="text-base font-semibold text-white">{category.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.technologies.map((technology) => (
                    <Badge key={technology} tone={category.title === "Frontend" ? "moss" : "neutral"}>
                      {technology}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
