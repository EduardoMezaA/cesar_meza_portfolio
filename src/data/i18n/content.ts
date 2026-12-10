export const content = {
  hero: {
    title: {
      en: "Hi, I'm Cesar Eduardo Meza Avila.",
      es: "Hola, soy Cesar Eduardo Meza Avila.",
    },
    subtitle: {
      en: "Full Stack developer. I own the whole stack — from the database to the interface.",
      es: "Desarrollador Full Stack. Soy responsable de todo el stack, desde la base de datos hasta la interfaz.",
    },
    description: {
      en: "React · Next.js · Node.js · TypeScript — full stack solutions with measurable impact.",
      es: "React · Next.js · Node.js · TypeScript — soluciones full stack con impacto medible.",
    },
    projectsBtn: { en: "View Projects", es: "Ver proyectos" },
    cvBtn: { en: "Download CV", es: "Descargar CV" },
  },

  about: {
    text: {
      en: "I have experience building full stack operational tools — from REST API design and database architecture to high-performance React interfaces — that real teams use daily. I focus on performance, visual detail, and measurable results, making sure the solution works end-to-end, not just on the surface. I integrate AI into my workflow to deliver faster and with higher quality.",
      es: "Tengo experiencia construyendo herramientas operativas full stack — desde el diseño de APIs REST y arquitectura de bases de datos hasta interfaces React de alto rendimiento — que equipos reales usan a diario. Me enfoco en rendimiento, detalle visual y resultados medibles, asegurando que la solución funcione de extremo a extremo, no solo en la superficie. Integro IA en mi flujo de trabajo para entregar más rápido y con mejor calidad.",
    },
  },

  skills: {
    backend: ["Node.js", "Express", "PHP", "Supabase", "Firebase"],
    frontend: [
      "React",
      "Next.js",
      "Vue",
      "Angular",
      "JavaScript(ES6+)",
      "TypeScript",
      "Tailwind",
      "Bootstrap",
    ],
    databases: ["SQL Server", "MySQL", "PostgreSQL", "MongoDB", "Firebase"],
    tools: ["Git", "GitHub", "Docker", "Vercel"],
    uiux: {
      en: ["Figma", "Responsive Design", "Design-to-Code"],
      es: ["Figma", "Diseño Responsivo", "Diseño a código"],
    },
    ai: {
      en: [
        "Claude Code",
        "Model Context Protocol (MCP)",
        "Agent Skills",
        "Spec-Driven Development (SDD)",
        "Prompt Engineering",
      ],
      es: [
        "Claude Code",
        "Model Context Protocol (MCP)",
        "Agent Skills",
        "Spec-Driven Development (SDD)",
        "Prompt Engineering",
      ],
    },
  },

  experience: [
    {
      role: { en: "Full Stack Developer", es: "Desarrollador Full Stack" },
      company: {
        en: "INDEPENDENT DEVELOPMENT",
        es: "DESARROLLO INDEPENDIENTE",
      },
      period: {
        en: "Jan 2026 - Present",
        es: "Ene 2026 - Presente",
      },
      bullets: {
        en: [
          "Designed and developed an end-to-end strength training web application using Next.js, TypeScript, and Supabase, and deployed it to production on Vercel, complete with real user registration and email verification.",
          "Implemented layered security: user and administrator roles, data isolation per user using Row Level Security in PostgreSQL, and an administration panel to manage the exercise catalog, including the uploading of images and GIFs.",
          "Built the core product experience—a guided workout routine featuring timers, a pause function, and weight logging—along with a progress dashboard that includes charts for frequency, volume, and strength. I delivered six features in an organized manner, using a specification-driven development approach.",
        ],
        es: [
          "Diseñé y desarrollé de punta a punta una aplicación web de entrenamiento de fuerza con Next.js, TypeScript y Supabase, y la llevé a producción en Vercel con registro real de usuarios y verificación de correo electrónico.",
          "Implementé seguridad por capas: roles de usuario y administrador, aislamiento de datos por usuario con Row Level Security en PostgreSQL y un panel de administración para gestionar el catálogo de ejercicios, incluida la carga de imágenes y GIF.",
          "Construí la experiencia central del producto, una rutina guiada con temporizadores, pausa y registro de peso, junto con un panel de progreso con gráficas de frecuencia, volumen y fuerza, y entregué seis funcionalidades de forma ordenada con desarrollo dirigido por especificación.",
        ],
      },
    },

    {
      role: { en: "Full Stack Developer", es: "Desarrollador Full Stack" },
      company: {
        en: "AUTOSISTEMA DE TORREÓN",
        es: "AUTOSISTEMA DE TORREÓN",
      },
      period: {
        en: "Jun 2025 - Dec 2025",
        es: "Jun 2025 - Dic 2025",
      },
      bullets: {
        en: [
          "Developed full stack solutions with React on the frontend and Node.js + SQL Server on the backend, including APIs, business logic, and dashboards used daily by operations teams.",
          "Implemented complex data visualizations with Highcharts, translating business requirements into functional interfaces.",
          "Reduced reporting time by 40% through end-to-end data centralization and automation.",
          "Automated Excel-to-database workflows using Node.js scripts, saving 5–7 hours per week for the operations team.",
          "Improved incident response time by 25% through real-time KPI monitoring.",
        ],
        es: [
          "Desarrollé soluciones full stack con React en frontend y Node.js + SQL Server en backend, incluyendo APIs, lógica de negocio y paneles de control usados diariamente por equipos de operaciones.",
          "Implementé visualizaciones de datos complejas con Highcharts, traduciendo requerimientos de negocio en interfaces funcionales.",
          "Reduje el tiempo de generación de informes en un 40% mediante automatización y centralización de datos end-to-end.",
          "Automaticé flujos de trabajo de Excel a base de datos mediante scripts en Node.js, ahorrando entre 5 y 7 horas semanales al equipo operativo.",
          "Implementé monitoreo de KPIs en tiempo real, mejorando el tiempo de respuesta a incidentes en un 25%.",
        ],
      },
    },

    {
      role: {
        en: "Full Stack Intern",
        es: "Practicante de Desarrollo Full Stack",
      },
      company: {
        en: "CICESE-UAT",
        es: "CICESE-UAT",
      },
      period: {
        en: "Feb 2024 - Aug 2024",
        es: "Feb 2024 - Ago 2024",
      },
      bullets: {
        en: [
          "Developed full stack internal web applications with Vue.js on the frontend and Node.js on the backend, including REST API design and MySQL database management.",
          "Built an interactive 360° virtual tour platform end-to-end — from database to interface — delivered production-ready.",
          "Designed and managed MySQL databases supporting internal tools used by research teams.",
          "Worked directly from mockups and written specs as the single source of truth for each delivery.",
        ],
        es: [
          "Desarrollé aplicaciones web internas full stack con Vue.js en frontend y Node.js en backend, incluyendo diseño de APIs REST y gestión de bases de datos MySQL.",
          "Construí una plataforma interactiva de visitas virtuales 360° de principio a fin — desde la base de datos hasta la interfaz — entregada lista para producción.",
          "Diseñé y administré bases de datos MySQL para soporte de herramientas internas utilizadas por equipos de investigación.",
          "Trabajé directamente con especificaciones y mockups como fuente de verdad para cada entrega.",
        ],
      },
    },
  ],

  projects: [
    {
      name: "Trazo Fit",
      description: {
        en: "Web-based strength training application. You select muscle groups and equipment; it generates a routine and guides you through it. It tracks your history and displays your progress using charts for frequency, volume, and strength per exercise.",
        es: "Aplicación web de entrenamiento de fuerza. Eliges grupos musculares y equipo, genera una rutina y te guía. Guarda tu historial y muestra tu progreso con gráficas de frecuencia, volumen y fuerza por ejercicio.",
      },
      image: "/projects/Trazo-Fit.png",
      imageAlt: "Trazo Fit preview",
      bullets: {
        en: [
          "Data isolated by user using Row-Level Security in PostgreSQL.",
          "Authentication with email verification and a role-based administration panel.",
          "Specification-driven development, documented in the repository.",
        ],
        es: [
          "Datos aislados por usuario con Row Level Security en PostgreSQL.",
          "Autenticación con verificación de correo y panel de administración por roles.",
          "Desarrollo dirigido por especificación, documentado en el repositorio.",
        ],
      },
      links: {
        demo: "https://trazo-fit-silk.vercel.app",
        repo: "https://github.com/EduardoMezaA/workout-app",
      },
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Vercel",
      ],
    },
    {
      name: "LineMonitor",
      description: {
        en: "Real-time productivity monitoring dashboard comparing actual output vs production targets, used daily by operations teams.",
        es: "Dashboard de monitoreo de productividad en tiempo real comparando producción real vs metas, usado diariamente por equipos operativos.",
      },
      image: "/projects/linemonitor6.png",
      imageAlt: "LineMonitor dashboard preview",
      bullets: {
        en: [
          "Full stack solution: Node.js + SQL Server backend with React and Highcharts frontend.",
          "Improved incident response time by 25% through real-time KPI visibility.",
          "100% increase in KPI visibility across operations teams.",
        ],
        es: [
          "Solución full stack: backend con Node.js + SQL Server y frontend con React y Highcharts.",
          "Mejoró el tiempo de respuesta a incidentes en un 25% mediante visibilidad de KPIs en tiempo real.",
          "Incremento del 100% en visibilidad de KPIs para equipos operativos.",
        ],
      },
      stack: ["React", "Node.js", "SQL Server", "Highcharts"],
    },

    /*{
      name: "InventoryManager",
      description: {
        en: "Enterprise full stack inventory system for complete device lifecycle management, from assignment to audit history.",
        es: "Sistema empresarial full stack para gestión completa del ciclo de vida de dispositivos, desde asignación hasta historial de auditoría.",
      },
      image: "/projects/inventorymanager3.png",
      imageAlt: "InventoryManager preview",
      bullets: {
        en: [
          "Full stack architecture: REST API with Node.js and React frontend with Tailwind CSS.",
          "Reduced lost or untracked devices by approximately 30%.",
          "Role-based access control for different team levels.",
        ],
        es: [
          "Arquitectura full stack: API REST con Node.js y frontend React con Tailwind CSS.",
          "Reducción de ~30% en dispositivos perdidos o sin seguimiento.",
          "Control de acceso por roles para distintos niveles del equipo.",
        ],
      },
      stack: ["React", "Node.js", "Tailwind CSS", "SQL Server"],
    },*/

    {
      name: "CtraceBranchCheck",
      description: {
        en: "Cable traceability system linking serial numbers to technical schematics, reducing manual entry errors in production records.",
        es: "Sistema de trazabilidad de cables que vincula números de serie con esquemáticos técnicos, reduciendo errores de captura en registros de producción.",
      },
      image: "/projects/ctrace6.png",
      imageAlt: "CtraceBranchCheck preview",
      bullets: {
        en: [
          "Automated cable registration and validation end-to-end, eliminating manual steps.",
          "Linked serial numbers directly to electrical schematics for full traceability.",
          "Reduced manual data entry errors by approximately 30%.",
        ],
        es: [
          "Automatización end-to-end del registro y validación de cables, eliminando pasos manuales.",
          "Vinculación directa de seriales con esquemáticos eléctricos para trazabilidad completa.",
          "Reducción de errores de captura manual en aproximadamente un 30%.",
        ],
      },
      stack: ["PHP", "JavaScript", "Bootstrap", "SQL Server"],
    },

    {
      name: "Virtual Tour Platform",
      description: {
        en: "Full stack interactive platform for building and exploring 360° virtual tours, delivered production-ready for CICESE.",
        es: "Plataforma interactiva full stack para construir y explorar recorridos virtuales 360°, entregada lista para producción en CICESE.",
      },
      image: "/projects/virtual-tour2.png",
      imageAlt: "Virtual Tour Platform preview",
      bullets: {
        en: [
          "Built end-to-end: Vue.js frontend, Node.js backend, and MySQL database.",
          "Enabled remote facility exploration for non-local stakeholders.",
          "Delivered production-ready and adopted by CICESE research teams.",
        ],
        es: [
          "Construida de extremo a extremo: frontend Vue.js, backend Node.js y base de datos MySQL.",
          "Permitió exploración remota de instalaciones para partes interesadas no locales.",
          "Entregada lista para producción y adoptada por equipos de investigación del CICESE.",
        ],
      },
      stack: ["Node.js", "Vue.js", "MySQL", "Pannellum"],
    },
  ],

  contact: {
    title: {
      en: "Interested in working together?",
      es: "¿Te interesa trabajar conmigo?",
    },
    subtitle: {
      en: "Let’s build something useful.",
      es: "Construyamos algo útil.",
    },
    email: "eduardomezaav@gmail.com",
    linkedin: "https://www.linkedin.com/in/eduardo-meza-avila/",
    github: "https://github.com/EduardoMezaA",
  },
};
