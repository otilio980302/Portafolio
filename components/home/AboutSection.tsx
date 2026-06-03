import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const principles = [
  "Entender primero el problema de negocio",
  "Diseñar soluciones mantenibles",
  "Entregar software preparado para producción",
];

export function AboutSection() {
  return (
    <section id="sobre-mi" className="animate-section bg-graphite py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
          <SectionHeading
            eyebrow="Sobre mí"
            title="Backend primero, full stack cuando el producto lo necesita."
            description="Soy Otilio Mercedes, desarrollador backend/full stack con 9+ años de experiencia construyendo soluciones empresariales con .NET, SQL Server, Azure y React."
          />

          <div className="rounded-lg border border-white/10 bg-ink/50 p-6 md:p-8">
            <p className="text-base leading-8 text-[#c8d0d8]">
              He trabajado en proyectos para retail, gobierno, biometría, sistemas POS, automatización de procesos,
              APIs internas, reportes y plataformas administrativas.
            </p>
            <p className="mt-5 text-base leading-8 text-[#c8d0d8]">
              Mi enfoque es simple: entender el problema de negocio, diseñar una solución mantenible y entregar
              software que realmente pueda operar en producción.
            </p>
            <p className="mt-5 text-sm font-semibold text-signal">Desarrollador desde 2017.</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {principles.map((principle) => (
                <div
                  key={principle}
                  className="rounded-md border border-white/10 bg-white/[0.045] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-signal/30"
                >
                  <p className="text-sm font-medium leading-6 text-mist">{principle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
