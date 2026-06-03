export type Service = {
  title: string;
  description: string;
};

export type Project = {
  name: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  categories: ProjectCategory[];
  result: string;
};

export type ProjectCategory = "APIs" | "Automatización" | "Sistemas internos" | "Cloud" | "Biometría";

export type TechCategory = {
  title: string;
  technologies: string[];
};

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};
