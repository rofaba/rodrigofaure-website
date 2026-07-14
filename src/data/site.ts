// Contenido del sitio. Desacoplado de los componentes para editar texto sin
// tocar el maquetado. Copy depurado del blueprint (sin frases vendehúmo).

export const site = {
  name: "Rodrigo Faure",
  role: "Software · Automatización · Datos · IA aplicada",
  location: "Málaga, España",
  email: "rodrigofaure@gmail.com",
  linkedin: "https://www.linkedin.com/in/rodrigofaure",
  tagline: "Escáner digital de procesos",
};

export const nav = [
  { label: "Problema", href: "#problema" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Perfil", href: "#perfil" },
];

export const hero = {
  eyebrow: "Escáner digital de procesos",
  title: "Del proceso desordenado a la solución digital clara.",
  subtitle:
    "Software, automatización, datos e IA aplicada para profesionales y empresas que necesitan herramientas útiles, procesos más simples y tecnología que se pueda usar de verdad.",
  ctaPrimary: { label: "Solicitar análisis inicial", href: "#contacto" },
  ctaSecondary: { label: "Ver servicios", href: "#servicios" },
  // Fragmentos "de entrada" (desorden) → "de salida" (sistema).
  inputs: [
    "tareas repetitivas",
    "datos dispersos",
    "procesos manuales",
    "hojas de cálculo",
    "emails",
    "herramientas desconectadas",
  ],
  outputs: [
    "automatización",
    "dashboard",
    "software interno",
    "IA aplicada",
    "documentación",
  ],
};

export const problem = {
  title: "Muchos problemas digitales no empiezan en la tecnología.",
  intro:
    "Empiezan en tareas repetitivas, datos dispersos, herramientas que no se comunican, procesos manuales y decisiones tomadas sin información clara.",
  cards: [
    {
      id: "01",
      title: "Tareas repetitivas",
      body: "Tiempo invertido en acciones que podrían automatizarse.",
    },
    {
      id: "02",
      title: "Datos dispersos",
      body: "Información repartida entre hojas de cálculo, documentos, correos o sistemas desconectados.",
    },
    {
      id: "03",
      title: "Procesos poco claros",
      body: "Flujos que dependen demasiado de la memoria, de personas concretas o de pasos manuales.",
    },
    {
      id: "04",
      title: "Herramientas infrautilizadas",
      body: "Software que ya existe pero no está bien conectado, documentado ni adaptado al uso real.",
    },
  ],
};

export const solution = {
  title: "Mi trabajo es convertir fricción en sistema.",
  intro:
    "Analizo el proceso, identifico oportunidades concretas y construyo soluciones proporcionadas al problema: software, automatización, dashboards, documentación, soporte o IA aplicada.",
  before: ["manual", "repetitivo", "disperso", "lento", "poco visible"],
  after: ["automatizado", "ordenado", "medible", "documentado", "sostenible"],
};

export const services = {
  title: "Servicios",
  intro:
    "Lidero con lo que más impacto suele tener. Cada solución es proporcional al problema, no al revés.",
  core: [
    {
      id: "01",
      title: "Automatización de procesos",
      body: "Flujos automatizados, integraciones, scripts y formularios conectados para reducir tareas repetitivas.",
    },
    {
      id: "02",
      title: "Software y herramientas internas",
      body: "Aplicaciones, funcionalidades a medida, formularios y pequeñas plataformas para mejorar el trabajo diario.",
    },
    {
      id: "03",
      title: "Dashboards y análisis de datos",
      body: "Organización de datos, indicadores, reportes y paneles para entender mejor lo que ocurre en el negocio.",
    },
    {
      id: "04",
      title: "IA aplicada a tareas reales",
      body: "Uso práctico de IA para resumir, clasificar, redactar, analizar o documentar, sin prometer magia.",
    },
  ],
  secondary: [
    {
      id: "05",
      title: "Soporte digital y documentación técnica",
      body: "Mantenimiento, mejora de herramientas existentes, documentación clara y acompañamiento técnico.",
    },
    {
      id: "06",
      title: "Criterio en entornos técnicos y regulados",
      body: "Mejoras digitales donde entender procesos profesionales, técnicos o sanitarios aporta valor real.",
    },
  ],
};

export const process = {
  title: "Cómo trabajo",
  intro: "Un recorrido corto y honesto, del escaneo a la entrega.",
  steps: [
    {
      id: "01",
      title: "Escanear",
      body: "Reviso el proceso, las herramientas, los datos y los puntos de fricción.",
    },
    {
      id: "02",
      title: "Detectar",
      body: "Identifico qué tareas consumen tiempo, qué información está dispersa y qué puede mejorar.",
    },
    {
      id: "03",
      title: "Diseñar",
      body: "Propongo una solución concreta, realista y proporcional al problema.",
    },
    {
      id: "04",
      title: "Construir",
      body: "Desarrollo la herramienta, automatización, dashboard, integración o documentación necesaria.",
    },
    {
      id: "05",
      title: "Acompañar",
      body: "Entrego, explico, documento y ajusto para que la solución funcione en el uso real.",
    },
  ],
};

export const differentiator = {
  pre: "Tecnología útil,",
  highlight: "sin humo.",
  body: "No se trata de meter IA en todo. Se trata de entender el problema, elegir bien la herramienta y construir algo que reduzca fricción, ahorre tiempo o mejore decisiones.",
};

export const useCases = {
  title: "Ejemplos de soluciones",
  intro:
    "Ejemplos posibles, no casos de éxito inventados. Sirven para ilustrar el tipo de problema que resuelvo.",
  items: [
    "Automatizar reportes a partir de hojas de cálculo",
    "Diseñar un dashboard de indicadores",
    "Conectar formularios, bases de datos y documentos",
    "Crear documentación técnica comprensible",
    "Prototipar una herramienta con IA para tareas repetitivas",
    "Ordenar los procesos digitales de una pyme",
  ],
};

export const about = {
  title: "Perfil",
  body: "Soy Rodrigo Faure, médico radiólogo con más de diez años de experiencia profesional y formación reciente en desarrollo de software. Trabajo en la intersección entre software, datos, automatización e inteligencia artificial aplicada, con foco en soluciones prácticas para profesionales, pymes y proyectos técnicos.",
  note: "La experiencia clínica aporta criterio para leer procesos complejos y distinguir lo importante del ruido. No es el tema de mi trabajo; es la forma en que lo abordo.",
};

export const contact = {
  title: "¿Tienes un proceso que podría funcionar mejor?",
  body: "Podemos empezar con un análisis inicial: revisar el problema, detectar oportunidades de mejora y definir una solución posible.",
  cta: "Solicitar análisis inicial",
  // Access key pública de Web3Forms (se expone en cliente por diseño; es seguro).
  // Consíguela gratis en https://web3forms.com poniendo tu email y pégala aquí.
  web3formsKey: "44ef686d-26d1-458f-8cb6-cad41d9f6549",
};
