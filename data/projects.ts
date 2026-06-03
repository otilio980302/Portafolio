import type { Project } from "@/types";

export const projects: Project[] = [
  {
    name: "Geographical Services API",
    description:
      "API para cálculo y consulta de tiendas cercanas usando coordenadas, reglas de negocio y actualización programada.",
    problem:
      "La empresa necesitaba identificar tiendas cercanas de forma eficiente, evitando cálculos costosos en cada consulta.",
    solution:
      "Diseñé una API en .NET con SQL Server para consultar ubicaciones, manejar datos obsoletos mediante IsStale y preparar procesos de actualización periódica.",
    technologies: [".NET", "C#", "SQL Server", "REST API", "Entity Framework", "Azure"],
    categories: ["APIs", "Cloud"],
    result:
      "Lógica centralizada, consultas más organizadas y base preparada para escalar el cálculo de distancias entre múltiples ubicaciones.",
  },
  {
    name: "Centralized Logging System",
    description:
      "Sistema centralizado para registrar, consultar y depurar eventos de múltiples aplicaciones.",
    problem:
      "Las aplicaciones necesitaban una forma común de registrar errores y consultar logs por nivel, rango de fechas y aplicación.",
    solution:
      "Construí una solución basada en Azure Functions, Azure Table Storage y Queue Storage, con endpoints para crear, consultar y purgar logs.",
    technologies: [
      ".NET",
      "Azure Functions",
      "Azure Table Storage",
      "Azure Queue Storage",
      "C#",
      "REST API",
    ],
    categories: ["APIs", "Automatización", "Cloud"],
    result:
      "Mayor trazabilidad, mejor depuración y una integración reutilizable para múltiples aplicaciones.",
  },
  {
    name: "Biometric Enrollment System",
    description:
      "Sistema de enrolamiento biométrico para captura de huellas dactilares y fotografía con validaciones de calidad.",
    problem:
      "El sistema necesitaba capturar huellas y fotografías cumpliendo validaciones de calidad, orientación, unicidad y compatibilidad con dispositivos biométricos.",
    solution:
      "Trabajé en módulos integrados con SDKs biométricos para captura, segmentación, validación y almacenamiento temporal de imágenes y huellas.",
    technologies: ["C#", ".NET Framework", "Windows Forms", "SQL Server", "SDK biométrico"],
    categories: ["Biometría", "Sistemas internos"],
    result:
      "Mejora del flujo de captura, corrección de errores de fotografía y manejo correcto de archivos temporales bloqueados.",
  },
  {
    name: "Workflow & Notification System",
    description:
      "Sistema para gestión de solicitudes, plazos, notificaciones y reportes administrativos.",
    problem:
      "La institución necesitaba controlar tiempos de respuesta, estados de solicitudes, vencimientos y reportes de cumplimiento.",
    solution:
      "Desarrollé servicios programados, endpoints, vistas SQL y lógica de negocio para calcular plazos, enviar alertas y generar reportes.",
    technologies: [".NET 7", "SQL Server", "Entity Framework", "Hosted Services", "Azure DevOps", "IIS"],
    categories: ["Automatización", "Sistemas internos"],
    result:
      "Mayor control operativo, alertas automáticas, reportes claros y seguimiento de cumplimiento por etapa.",
  },
];
