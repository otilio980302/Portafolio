import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const problems = [
  "Procesos manuales y repetitivos",
  "APIs lentas o mal estructuradas",
  "Sistemas internos difíciles de mantener",
  "Reportes manuales",
  "Integraciones pendientes entre sistemas",
  "Datos desorganizados",
  "Falta de trazabilidad y logging",
];

export function ProblemSection() {
  return (
    <section className="animate-section bg-graphite py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-start">
          <SectionHeading
            eyebrow="Problemas que resuelvo"
            title="Software pensado para operar, medir y sostener procesos reales."
            description="Mi trabajo se enfoca en convertir fricción operativa en sistemas confiables: menos tareas manuales, mejores datos y servicios listos para crecer."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            {problems.map((problem, index) => (
              <div
                key={problem}
                className="rounded-lg border border-white/10 bg-ink/45 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-copper/35 hover:bg-ink/65"
              >
                <span className="text-xs font-semibold text-copper">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-base font-medium text-mist">{problem}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
