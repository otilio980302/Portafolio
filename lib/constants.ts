import type { NavItem, ProjectCategory, SocialLink } from "@/types";

export const contactEmail = "otiliomercedes980302@gmail.com";

export const directEmailSubject = "Consulta desde tu portafolio";

export const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/otiliomercedes/" },
  { label: "GitHub", href: "https://github.com/otiliomercedes" },
  { label: "Email", href: `mailto:${contactEmail}` },
];

export const projectCategories: ("Todos" | ProjectCategory)[] = [
  "Todos",
  "APIs",
  "Automatización",
  "Sistemas internos",
  "Cloud",
  "Biometría",
];

export const contactProjectTypes = [
  "API / Backend",
  "Automatización",
  "Sistema interno",
  "Dashboard",
  "Integración",
  "Consultoría técnica",
  "Otro",
];
