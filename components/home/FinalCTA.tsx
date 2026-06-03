import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function FinalCTA() {
  return (
    <section className="animate-section bg-graphite py-16">
      <Container>
        <div className="rounded-lg border border-signal/20 bg-[linear-gradient(135deg,rgba(79,209,197,0.13),rgba(213,155,91,0.1),rgba(255,255,255,0.035))] p-8 md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal">Disponible para oportunidades</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-normal text-white sm:text-3xl">
                ¿Tienes un proceso lento, manual o difícil de mantener?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#c8d0d8]">
                Puedo ayudarte a convertirlo en una API, automatización o sistema web preparado para operar en
                producción.
              </p>
            </div>
            <Button href="#contacto" className="shrink-0" aria-label="Ir a contacto para hablar del proyecto">
              Hablemos del proyecto
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
