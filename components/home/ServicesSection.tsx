import { services } from "@/data/services";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesSection() {
  return (
    <section id="servicios" className="animate-section bg-ink py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Servicios"
          title="Soluciones backend y full stack para operaciones empresariales."
          description="Puedo entrar en proyectos nuevos, mejorar sistemas existentes o construir herramientas internas que conecten personas, datos y procesos."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="p-6 transition duration-300 hover:-translate-y-1 hover:border-signal/40 hover:bg-white/[0.065] hover:shadow-[0_24px_72px_rgba(0,0,0,0.34)]"
            >
              <span className="text-sm font-semibold text-signal">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{service.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
