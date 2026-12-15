export const PROJECTS = [
  {
    id: 'cronicas-de-pasteur',
    title: 'Crónicas de Pasteur',
    category: 'UX/UI',
    tags: ['UX/UI', 'Desarrollo', 'Web'],
    image: './src/project-card-1.webp', // Recomendado: migrar a ./src/projects/calcos-ra.webp
    summary: 'Sitio web interactivo que realiza una musealización virtual de la historia de Pasteur mediante la exhibición de datos históricos con imágenes, sonido, video y texto.',
    role: 'Diseñador UX/UI & Desarrollador Web',
    tools: ['Figma', 'HTML5', 'CSS3', 'JavaScript', 'Three.js', 'Blender'],
    url: 'https://cronicas-pasteur-web-socket.vercel.app/'
  },
  {
    id: 'rolling-stone',
    title: 'Rolling Stone Colombia',
    category: 'UX/UI',
    tags: ['UX/UI', 'Web'],
    image: './src/project-card-2.webp',
    summary: 'Rediseño del sitio web de Rolling Stone Colombia, con foco en música y cultura. Se optimizó la arquitectura de la información y se mejoraron secciones clave como Inicio, Notas y Perfiles.',
    role: 'Diseñador UX/UI',
    tools: ['Figma', 'Adobe Creative Suite'],
    url: 'https://www.behance.net/gallery/187337059/Rolling-Stone-Colombia-Website-Redesign'
  },
  {
    id: 'vino-teca',
    title: 'VINO-TECA',
    category: 'UX/UI',
    tags: ['UX/UI', 'Web'],
    image: './src/project-card-3.webp',
    summary: 'Landing-page para VINO-TECA orientada a atraer nuevos clientes, con diseño enfocado en la promoción de marca y una llamada a la acción efectiva.',
    role: 'Diseñador UX/UI & Desarrollador Web',
    tools: ['Figma', 'Adobe Creative Suite'],
    url: 'https://www.behance.net/gallery/186632429/VINO-TECA-Landing-Page-UXUI'
  },
  {
    id: 'graciela-lacoste',
    title: 'Graciela Lacoste',
    category: 'Gráfico',
    tags: ['Gráfico'],
    image: './src/project-card-4.webp',
    summary: 'Diseño de una voucher-card para regalar en formato físico, combinando la estética visual y funcional, ideal para promociones personalizadas.',
    role: 'Diseñador Gráfico',
    tools: ['Adobe Creative Suite'],
    url: 'https://www.behance.net/gallery/194318281/Masajista-Graciela-Lacoste-Voucher-Gift-Card'
  },
  {
    id: 'cucusitas',
    title: 'Cucusita’s',
    category: 'Gráfico',
    tags: ['Gráfico'],
    image: './src/project-card-5.webp',
    summary: 'Diseño de una voucher-card para regalar en formato físico, combinando la estética visual y funcional, ideal para promociones personalizadas.',
    role: 'Diseñador Gráfico',
    tools: ['Adobe Creative Suite'],
    url: 'https://www.behance.net/gallery/194308269/Cucusitas-Accesorios-Brandinga'
  },
  {
    id: 'artimanias',
    title: 'Festival Artimañas',
    category: 'Web',
    tags: ['Web', 'Desarrollo','UX/UI'],
    image: './src/project-card-6.webp',
    summary: 'Landing-page responsiva para el Festival Artimañas orientada a exhibir información sobre qué es este festival, acceso a ediciones pasadas y contenido relacionado.',
    role: 'Diseñador UX/UI & Desarrollador Web',
    tools: ['Figma', 'HTML5', 'CSS3', 'JavaScript'],
    url: 'https://taller5.ludic.cc/artimanias/'
  }
];

export const IMMERSIVE_WORKS = [
  {
    type: 'Lorem ipsum dolor sit amet',
    title: 'consectetur adipiscing elit.',
    description: 'Cras sed massa quis sem fringilla lobortis eget vel elit. Curabitur eget gravida sapien, eget scelerisque dui. Nulla facilisi. Sed efficitur ornare cursus.',
    tech: ['Tech1', 'Tech2', 'Tech3', 'Tech4']
  },
  {
    type: 'Lorem ipsum dolor sit amet',
    title: 'consectetur adipiscing elit.',
    description: 'Cras sed massa quis sem fringilla lobortis eget vel elit. Curabitur eget gravida sapien, eget scelerisque dui. Nulla facilisi. Sed efficitur ornare cursus.',
    tech: ['Tech1', 'Tech2', 'Tech3', 'Tech4']
  },
  {
    type: 'Lorem ipsum dolor sit amet',
    title: 'consectetur adipiscing elit.',
    description: 'Cras sed massa quis sem fringilla lobortis eget vel elit. Curabitur eget gravida sapien, eget scelerisque dui. Nulla facilisi. Sed efficitur ornare cursus.',
    tech: ['Tech1', 'Tech2', 'Tech3', 'Tech4']
  }
];

export const SKILLS = [
  { name: 'Figma', domain: 'UX/UI · Prototyping', level: 96 },
  { name: 'Adobe Creative Suite', domain: 'Visual · Editorial', level: 94 },
  { name: 'HTML5', domain: 'Semántica · WCAG', level: 96 },
  { name: 'CSS3', domain: 'Design Systems · Grid', level: 95 },
  { name: 'JavaScript', domain: 'ES6+ · DOM · APIs', level: 90 },
  { name: 'React', domain: 'SPA · Hooks · State', level: 86 },
  { name: 'Git', domain: 'Control de Versiones', level: 88 },
  { name: 'Processing', domain: 'Arte Generativo', level: 84 },
  { name: 'Unity', domain: 'Entornos 3D · Interacción', level: 80 },
  { name: 'Arduino', domain: 'Computación Física', level: 85 }
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Comprender',
    summary: 'Investigar el contexto, reconocer a las personas involucradas y comprender qué necesidad busca resolver el proyecto. Escuchar, observar y reunir información permite evitar soluciones basadas únicamente en suposiciones.',
    deliverables: ['Entrevistas', 'Observación', 'Investigación', 'Benchmark', 'Análisis heurístico']
  },
  {
    number: '02',
    title: 'Interpretar',
    summary: 'Organizar la información, reconocer patrones y establecer prioridades. Esta etapa permite traducir necesidades dispersas en oportunidades de diseño y definir qué aspectos requieren mayor atención.',
    deliverables: ['Mapas de empatía', 'Personas', 'Journeys', 'Arquitectura de información', 'Definición de necesidades']
  },
  {
    number: '03',
    title: 'Experimentar',
    summary: 'Probar ideas, buscar referencias y alternativas de interacción. Trabajar con bocetos, referencias y prototipos permite comparar posibilidades y anticipar cómo podría funcionar una solución.',
    deliverables: ['Conceptualización', 'User flows', 'Wireframes', 'Prototipos', 'Pruebas técnicas']
  },
  {
    number: '04',
    title: 'Validar',
    summary: 'Contrastar las propuestas con sus objetivos y con las necesidades de las personas involucradas. Identificar dificultades, recibir devoluciones y ajustar aquello que no está funcionando.',
    deliverables: ['Pruebas de usabilidad', 'Evaluaciones de accesibilidad', 'Pruebas de funcionalidad', 'Iteración']
  },
  {
    number: '05',
    title: 'Construir',
    summary: 'Materializar las decisiones de diseño mediante sistemas visuales, interfaces, código y tecnologías adecuadas al proyecto. Cuidar tanto el resultado como su funcionamiento, documentación y posibilidades de evolución.',
    deliverables: ['Prototipos de alta fidelidad', 'Desarrollo', 'Pruebas de implementación', 'Documentación']
  },
  {
    number: '06',
    title: 'Iteración',
    summary: 'El proceso que sigue abierto: Diseñar no termina necesariamente cuando se publica un sitio o se implementa una experiencia. Observar cómo funciona, reconocer nuevas necesidades y aprender de su uso también forma parte del proceso.',
    deliverables: ['Iterar', 'Iterar', 'Y seguir iterando para mejorar la solución']
  }
];