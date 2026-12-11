/* ============================================================
   DATOS DEL PORTAFOLIO — edita SOLO este archivo para cambiar
   enlaces, proyectos y datos de contacto.
   - Si un enlace queda vacío (""), su botón no se muestra.
   - No hay métricas inventadas: agrega las reales en "result".
   ============================================================ */
window.SITE = {
  email: "diego.coras.27@unsch.edu.pe",
  github: "DiegoCoras06",
  githubUrl: "https://github.com/DiegoCoras06",
  // Para que el formulario envíe correos reales: crea un formulario gratis en
  // https://formspree.io y pega aquí su ID (ej. "xabcdefg"). Si está vacío,
  // el formulario abre tu aplicación de correo con el mensaje listo.
  formspreeId: "",
  // Tu URL final (Netlify/Vercel/GitHub Pages), para el SEO y para compartir.
  siteUrl: ""
};

window.PROJECTS = [
  {
    id: "detecser",
    tags: ["web", "ia", "datos"],
    img: "html_finalprojimages/p-detecser.svg",
    stack: ["FastAPI", "React", "Vite", "Tailwind CSS", "PostgreSQL (Neon)", "Alembic", "scikit-learn"],
    demo: "",
    code: "https://github.com/DiegoCoras06",
    es: {
      title: "DETECSER",
      short: "Plataforma que predice el riesgo de deserción de estudiantes de la UNSCH y genera alertas.",
      problem: "La deserción universitaria suele detectarse tarde, cuando el estudiante ya abandonó los estudios.",
      solution: "Plataforma full-stack con un componente de Machine Learning que identifica estudiantes en riesgo y genera alertas automáticas.",
      result: "Sistema completo: API, base de datos con migraciones, interfaz web y modelo predictivo."
    },
    en: {
      title: "DETECSER",
      short: "Platform that predicts dropout risk for UNSCH students and raises alerts.",
      problem: "University dropout is usually detected late, once the student has already left.",
      solution: "Full-stack platform with a Machine Learning component that flags at-risk students and sends automatic alerts.",
      result: "Complete system: API, migrated database, web interface and predictive model."
    }
  },
  {
    id: "chatbot",
    tags: ["ia"],
    img: "html_finalprojimages/p-chatbot.svg",
    stack: ["IA", "Chatbot", "Investigación"],
    demo: "",
    code: "",
    es: {
      title: "Chatbot socrático",
      short: "Tesis: influencia de un chatbot que guía con preguntas en el pensamiento crítico.",
      problem: "Las respuestas directas de la IA pueden reducir el esfuerzo de pensar del estudiante.",
      solution: "Un chatbot que, en lugar de dar la respuesta, guía con preguntas (método socrático).",
      result: "Tesis en desarrollo en la UNSCH sobre su efecto en el pensamiento crítico."
    },
    en: {
      title: "Socratic chatbot",
      short: "Thesis: how a chatbot that guides with questions influences critical thinking.",
      problem: "Direct AI answers can reduce the effort students put into thinking.",
      solution: "A chatbot that guides with questions instead of giving the answer (Socratic method).",
      result: "Thesis in progress at UNSCH on its effect on critical thinking."
    }
  },
  {
    id: "mapa",
    tags: ["web", "datos"],
    img: "html_finalprojimages/p-mapa.svg",
    stack: ["Leaflet", "Firebase", "JavaScript"],
    demo: "",
    code: "",
    es: {
      title: "Mapa Alerta Comunitaria",
      short: "Mapa en tiempo real de alertas por severidad, centrado en Ayacucho.",
      problem: "Los avisos de seguridad de la comunidad circulan dispersos y sin ubicación.",
      solution: "Un mapa que muestra alertas por nivel de severidad en tiempo real.",
      result: "Mapa interactivo centrado en Ayacucho con datos sincronizados."
    },
    en: {
      title: "Community Alert Map",
      short: "Real-time map of alerts by severity, centered on Ayacucho.",
      problem: "Community safety notices are scattered and have no location.",
      solution: "A map that shows alerts by severity level in real time.",
      result: "Interactive map centered on Ayacucho with synced data."
    }
  },
  {
    id: "taskly",
    tags: ["web"],
    img: "html_finalprojimages/p-taskly.svg",
    stack: ["Vite", "React", "TypeScript"],
    demo: "",
    code: "https://github.com/DiegoCoras06",
    es: {
      title: "Taskly",
      short: "Administrador de tareas publicado en Netlify, con repositorio en GitHub.",
      problem: "Llevar las tareas diarias en notas sueltas hace perder el hilo.",
      solution: "App web para crear, completar y organizar tareas, con tipado estricto en TypeScript.",
      result: "Publicada en Netlify, con el código abierto en GitHub."
    },
    en: {
      title: "Taskly",
      short: "Task manager deployed on Netlify, with its repository on GitHub.",
      problem: "Keeping daily tasks in loose notes makes you lose track.",
      solution: "Web app to create, complete and organize tasks, strictly typed with TypeScript.",
      result: "Deployed on Netlify, with the code open on GitHub."
    }
  },
  {
    id: "carrito",
    tags: ["web"],
    img: "html_finalprojimages/p-taskly.svg",
    stack: ["React", "useContext", "useReducer", "localStorage"],
    demo: "",
    code: "https://github.com/DiegoCoras06/lab06-react-avanzado",
    es: {
      title: "Carrito offline-first",
      short: "Laboratorio 06 (IS-882): carrito con estado complejo, contexto y custom hooks.",
      problem: "Un carrito de compras debe conservar su estado aunque se recargue la página o se pierda la conexión.",
      solution: "Estado global con useContext + useReducer y persistencia en localStorage.",
      result: "Carrito que funciona offline-first. Repositorio público en GitHub."
    },
    en: {
      title: "Offline-first cart",
      short: "Lab 06 (IS-882): shopping cart with complex state, context and custom hooks.",
      problem: "A shopping cart must keep its state across reloads and connection loss.",
      solution: "Global state with useContext + useReducer, persisted in localStorage.",
      result: "Cart that works offline-first. Public repository on GitHub."
    }
  },
  {
    id: "bitacora",
    tags: ["movil"],
    img: "html_finalprojimages/p-bitacora.svg",
    stack: ["Expo", "React Native"],
    demo: "",
    code: "",
    es: {
      title: "Bitácora con fotos",
      short: "App móvil para guardar notas con fotos y compartirlas desde el teléfono.",
      problem: "Registrar notas con evidencia fotográfica en el momento es incómodo.",
      solution: "App móvil que une notas y fotos, y las comparte con el menú nativo del teléfono.",
      result: "App funcional con Expo y React Native."
    },
    en: {
      title: "Photo journal",
      short: "Mobile app to save notes with photos and share them from the phone.",
      problem: "Recording notes with photo evidence on the spot is awkward.",
      solution: "Mobile app that pairs notes with photos and shares them via the native share sheet.",
      result: "Working app built with Expo and React Native."
    }
  },
  {
    id: "casaca",
    tags: ["web"],
    img: "html_finalprojimages/p-casaca.svg",
    stack: ["WordPress", "Elementor"],
    demo: "",
    code: "",
    es: {
      title: "CASACA CO",
      short: "Tienda de casacas para damas y caballeros, con descuento del 20%.",
      problem: "Un negocio de ropa necesitaba vender en línea sin programar un sistema desde cero.",
      solution: "Tienda en WordPress con Elementor para damas y caballeros.",
      result: "Tienda en línea con catálogo y promoción del 20%."
    },
    en: {
      title: "CASACA CO",
      short: "Jacket store for women and men, with a 20% discount.",
      problem: "A clothing business needed to sell online without building a system from scratch.",
      solution: "WordPress store built with Elementor for women and men.",
      result: "Online store with catalog and a 20% promotion."
    }
  }
];

/* Línea de tiempo (sin fechas inventadas: solo estado) */
window.TIMELINE = [
  { kind: "edu", state: "now",
    es: { t: "Ingeniería de Sistemas — UNSCH", d: "Universidad Nacional de San Cristóbal de Huamanga, Ayacucho. Orientación al desarrollo de software." },
    en: { t: "Systems Engineering — UNSCH", d: "National University of San Cristóbal de Huamanga, Ayacucho. Software development focus." } },
  { kind: "lab", state: "done", link: "https://github.com/DiegoCoras06/lab06-react-avanzado",
    es: { t: "Lab 06 · IS-882 Desarrollo Web", d: "Estado complejo, contexto y custom hooks: carrito offline-first con useContext + useReducer + localStorage." },
    en: { t: "Lab 06 · IS-882 Web Development", d: "Complex state, context and custom hooks: offline-first cart with useContext + useReducer + localStorage." } },
  { kind: "lab", state: "done", link: "https://github.com/DiegoCoras06/guia-01-arqSoftware",
    es: { t: "Guía 01 · Arquitectura de Software", d: "Laboratorio con evidencias documentadas en GitHub." },
    en: { t: "Guide 01 · Software Architecture", d: "Lab with documented evidence on GitHub." } },
  { kind: "proj", state: "now",
    es: { t: "DETECSER", d: "Sistema full-stack de detección de riesgo de deserción estudiantil con Machine Learning." },
    en: { t: "DETECSER", d: "Full-stack student dropout risk detection system with Machine Learning." } },
  { kind: "thesis", state: "now",
    es: { t: "Tesis: chatbot socrático", d: "Influencia de un chatbot que guía con preguntas en el pensamiento crítico." },
    en: { t: "Thesis: Socratic chatbot", d: "How a chatbot that guides with questions influences critical thinking." } }
];

/* Certificaciones: agrega las tuyas aquí { es:{t,d}, en:{t,d}, link:"" } */
window.CERTS = [];

/* Recomendaciones de ejemplo (del proyecto del curso). Reemplázalas por reales. */
window.DEFAULT_RECS = [
  { name: "Marcela Quispe · compañera de equipo", demo: true,
    text: "Diego aprende rápido y no se queda con la duda: pregunta, prueba y mejora. En el equipo propone ideas claras y ayuda a que todos avancemos juntos." },
  { name: "Luis Huamán · docente de laboratorio", demo: true,
    text: "Su código es ordenado y sus interfaces se entienden a la primera. Cumple los plazos y explica sus decisiones con calma, lo que hace fácil trabajar con él." },
  { name: "Rosa Tineo · cliente de práctica", demo: true,
    text: "Se involucró en el proyecto desde la primera reunión. Entiende el problema antes de programar y siempre piensa en quienes usarán la aplicación." }
];

/* Habilidades para la esfera 3D */
window.SKILLS = [
  { n: "HTML", i: "html5.png" }, { n: "CSS", i: "CSS3.png" }, { n: "JavaScript", i: "js.jpeg" },
  { n: "TypeScript", i: "ts.svg" }, { n: "React", i: "react.png" }, { n: "Node.js", i: "node.png" },
  { n: "Python", i: "python.svg" }, { n: "SQL", i: "sql.svg" }, { n: "Tailwind", i: "tailwind.svg" },
  { n: "Git", i: "git.svg" }
];

window.PROJECTS = [{"id": "tarea-ia", "tags": ["academico", "web", "ia"], "img": "assets/tarea-ia.png", "stack": ["HTML5"], "demo": "trabajos/ia/index.html", "code": "", "es": {"title": "Inteligencia Artificial", "short": "Primera página web: conceptos, características y aplicaciones de la IA.", "problem": "Estructurar contenido educativo con HTML semántico.", "solution": "Primera página web: conceptos, características y aplicaciones de la IA.", "result": "Una página con encabezados, párrafos y listas."}, "en": {"title": "Artificial Intelligence", "short": "First web page: AI concepts, features and applications.", "problem": "Structure educational content with semantic HTML.", "solution": "First web page: AI concepts, features and applications.", "result": "A page with headings, paragraphs and lists."}}, {"id": "tarea-needles", "tags": ["academico", "web"], "img": "assets/tarea-needles.png", "stack": ["HTML5", "CSS", "Navegación"], "demo": "trabajos/needles/index.html", "code": "", "es": {"title": "Needles & VU", "short": "Sitio multipágina dedicado al sonido analógico y equipos vintage.", "problem": "Organizar información y navegación de un sitio temático.", "solution": "Sitio multipágina dedicado al sonido analógico y equipos vintage.", "result": "Cinco páginas, galería, diario, contacto y recursos visuales."}, "en": {"title": "Needles & VU", "short": "Multi-page site about analog sound and vintage equipment.", "problem": "Organize information and navigation for a themed website.", "solution": "Multi-page site about analog sound and vintage equipment.", "result": "Five pages, gallery, journal, contact and visual assets."}}, {"id": "tarea-libromundo", "tags": ["academico", "web"], "img": "assets/tarea-libromundo.png", "stack": ["HTML5", "Audio", "Video"], "demo": "trabajos/libromundo/index.html", "code": "", "es": {"title": "LibroMundo", "short": "Librería digital que reúne tablas, formularios, vídeo y audio.", "problem": "Integrar los elementos practicados en laboratorios de desarrollo web.", "solution": "Librería digital que reúne tablas, formularios, vídeo y audio.", "result": "Ocho páginas HTML con navegación y recursos multimedia locales."}, "en": {"title": "LibroMundo", "short": "Digital bookstore featuring tables, forms, video and audio.", "problem": "Integrate elements practiced in web development labs.", "solution": "Digital bookstore featuring tables, forms, video and audio.", "result": "Eight HTML pages with navigation and local multimedia assets."}}] .concat(window.PROJECTS);
