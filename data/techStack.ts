import type { TechCategory } from "@/types";

export const techStack: TechCategory[] = [
  {
    title: "Backend",
    technologies: [".NET", "C#", "ASP.NET Core", "Entity Framework", "REST APIs", "OData"],
  },
  {
    title: "Database",
    technologies: ["SQL Server", "Stored Procedures", "Views", "Query Optimization"],
  },
  {
    title: "Cloud & DevOps",
    technologies: ["Azure Functions", "Azure Storage", "Azure DevOps", "IIS", "CI/CD"],
  },
  {
    title: "Frontend",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Testing & Tools",
    technologies: ["xUnit", "Moq", "Postman", "Swagger", "Git"],
  },
];
