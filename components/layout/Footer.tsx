import { Container } from "@/components/layout/Container";
import { contactEmail, socialLinks } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080a0d] py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-white">Otilio Mercedes</p>
          <p className="mt-1 text-sm text-muted">Backend & Full Stack Developer</p>
          <a href={`mailto:${contactEmail}`} className="mt-2 inline-flex text-sm text-signal transition hover:text-[#72e4d9]">
            {contactEmail}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-muted transition hover:text-signal">
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-sm text-muted">© {year} Otilio Mercedes. Todos los derechos reservados.</p>
      </Container>
    </footer>
  );
}
