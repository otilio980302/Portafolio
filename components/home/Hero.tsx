import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const heroMetrics = [
  { label: "Experiencia", value: "9+ años" },
  { label: "Enfoque", value: "Backend / APIs" },
  { label: "Desde", value: "2017" },
];

export function Hero() {
  return (
    <section id="inicio" className="animate-section relative overflow-hidden border-b border-white/10 bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_16%,rgba(79,209,197,0.16),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(213,155,91,0.13),transparent_30%)]" />
      <Container className="relative grid min-h-[calc(100vh-80px)] items-center gap-12 py-14 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:py-20">
        <div className="max-w-3xl">
          <Badge tone="cyan">Backend empresarial, APIs e integraciones</Badge>
          <h1 className="mt-7 text-balance text-3xl font-semibold leading-[1.12] tracking-normal text-white sm:text-4xl md:text-5xl xl:text-6xl">
            Backend & Full Stack Developer especializado en .NET, SQL Server, Azure y React
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#c8d0d8]">
            Construyo APIs, sistemas internos, automatizaciones e integraciones para empresas que necesitan soluciones
            robustas, escalables y fáciles de mantener.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
            9+ años desarrollando soluciones empresariales para retail, gobierno, biometría, POS, automatización y
            sistemas internos.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge tone="moss">Desarrollador desde 2017</Badge>
            <Badge tone="copper">Disponible para roles backend/full stack y automatización empresarial</Badge>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#proyectos" aria-label="Ver proyectos destacados de Otilio Mercedes">
              Ver proyectos
            </Button>
            <Button href="#contacto" variant="secondary" aria-label="Ir a la sección de contacto">
              Contactarme
            </Button>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {heroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-signal/30 hover:bg-white/[0.065]"
              >
                <p className="text-xl font-semibold text-white">{metric.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[1.5rem] border border-signal/15 bg-signal/5 blur-2xl" />
          <div className="relative overflow-hidden rounded-xl border border-white/12 bg-graphite shadow-soft">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex gap-2" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#ff6b6b]" />
                <span className="size-2.5 rounded-full bg-copper" />
                <span className="size-2.5 rounded-full bg-signal" />
              </div>
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Operations Console</span>
            </div>
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/backend-operations-hero.png"
                alt="Dashboard profesional de operaciones backend, APIs, logs e integraciones cloud"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
