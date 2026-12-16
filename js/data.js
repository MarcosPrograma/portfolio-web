export const PROJECTS = [
    {
        id: 'cronicas-de-pasteur',
        title: 'Crónicas de Pasteur',
        category: 'UX/UI',
        tags: ['UX/UI', 'Desarrollo', 'Web'],
        image: './src/project-card-1.webp',
        summary: 'Sitio web interactivo que realiza una musealización virtual de la historia de Pasteur mediante la exhibición de datos históricos con imágenes, sonido, video y texto.',
        role: 'Diseñador UX/UI & Desarrollador Web',
        tools: ['Figma', 'HTML5', 'CSS3', 'JavaScript', 'Three.js', 'Blender'],
        caseStudyUrl: 'https://www.behance.net/',
        projectUrl: 'https://cronicas-pasteur-web-socket.vercel.app/'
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
        caseStudyUrl: 'https://www.behance.net/gallery/187337059/Rolling-Stone-Colombia-Website-Redesign'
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
        caseStudyUrl: 'https://www.behance.net/gallery/186632429/VINO-TECA-Landing-Page-UXUI'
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
        caseStudyUrl: 'https://www.behance.net/gallery/194318281/Masajista-Graciela-Lacoste-Voucher-Gift-Card'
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
        caseStudyUrl: 'https://www.behance.net/gallery/194308269/Cucusitas-Accesorios-Brandinga'
    },
    {
        id: 'artimanias',
        title: 'Festival Artimañas',
        category: 'Web',
        tags: ['Web', 'Desarrollo', 'UX/UI'],
        image: './src/project-card-6.webp',
        summary: 'Landing-page responsiva para el Festival Artimañas orientada a exhibir información sobre qué es este festival, acceso a ediciones pasadas y contenido relacionado.',
        role: 'Diseñador UX/UI & Desarrollador Web',
        tools: ['Figma', 'HTML5', 'CSS3', 'JavaScript'],
        projectUrl: 'https://taller5.ludic.cc/artimanias/'
    }
];

export const IMMERSIVE_WORKS = [
    {
        type: 'Instalación',
        title: 'DESMESURA',
        description: 'Instalación inmersiva e interactiva surgida de un proceso colectivo de experimentación artística en torno al cruce entre arte y tecnología. A través de la imagen, el sonido y la interacción, explora las relaciones entre espacio, percepción y escala, convirtiendo la presencia de quienes la habitan en parte activa de la experiencia.',
        tech: ['TouchDesigner', 'Cámaras', 'Mapping'],
        youtubeId: '', 
        image: './src/exp-card-desmesura.webp'
    },
    {
        type: 'Realidad aumentada',
        title: 'DARvid: Calcos en Realidad Aumentada',
        description: 'Experiencia desarrollada para el Área de Museo (FDA-UNLP) que permite explorar piezas escultóricas de la colección mediante modelos 3D. A través de tecnologías de realidad aumentada, las esculturas pueden visualizarse e integrarse al entorno físico, ofreciendo nuevas formas de observar y descubrir el patrimonio.',
        tech: ['MindAR', 'ARCore', 'WebXR', 'Apple AR Quick Look', 'Three.js', 'Blender'],
        youtubeId: 'AI8rOj7fXcY',
        image: ''
    },
    {
        type: 'Arte Electrónico',
        title: 'MiPueblo.glTF',
        description: 'Obra de arte electrónico para explorar la historia y patrimonio de Pasteur, una localidad del noroeste bonaerense. A través de una instalación interactiva y un sitio web, invita a descubrir historias, documentos y fotografías mediante un recorrido que articula objetos tangibles y contenidos digitales.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'ESP32', 'WebSocket', 'Blender'],
        youtubeId: 'Wam4-SeiNrA',
        image: ''
    },
    {
        type: 'Arte Electrónico',
        title: 'No signal',
        description: 'Instalación de arte electrónico que explora la relación de dependencia entre las personas y la tecnología. A través de cinco pantallas, imágenes audiovisuales y una interfaz corporal, invita a buscar señal mediante movimientos y posturas incómodas. Una experiencia inmersiva que cuestiona cuánto estamos dispuestos a sacrificar para permanecer conectados.',
        tech: ['Processing', 'Cámaras'],
        youtubeId: 'AlJSLYHqy8M',
        image: ''
    }
];

export const TOOL_GROUPS = [
    {
        id: 'design-prototyping',
        title: 'Diseño y prototipado',
        description: 'Creación de interfaces centradas en el usuario, sistemas de diseño, wireframes, prototipos y piezas gráficas.',
        tools: [
            { name: 'Figma', icon: 'figma' },
            { name: 'Adobe Creative Suite', icon: 'adobe' }
        ]
    },
    {
        id: 'web-dev',
        title: 'Desarrollo web',
        description: 'Construcción de sitios y aplicaciones web, accesibles, responsivas e interactivas.',
        tools: [
            { name: 'HTML', icon: 'html' },
            { name: 'CSS', icon: 'css' },
            { name: 'JavaScript', icon: 'js' },
            { name: 'Bootstrap', icon: 'bootstrap' },
            { name: 'Tailwind CSS', icon: 'tailwind' },
            { name: 'Three.js', icon: 'threejs' },
            { name: 'React.js', icon: 'react' },
            { name: 'Git', icon: 'git' },
            { name: 'GitHub', icon: 'github' }
        ]
    },
    {
        id: 'experimentation-interaction',
        title: 'Experimentación e interacción',
        description: 'Desarrollo de proyectos y experiencias interactivas, digitales y físicas.',
        tools: [
            { name: 'Arduino', icon: 'arduino' },
            { name: 'ESP32', icon: 'esp32' },
            { name: 'Unity', icon: 'unity' },
            { name: 'Processing', icon: 'processing' },
            { name: 'C#', icon: 'csharp' },
            { name: 'ARCore', icon: 'arcore' }
        ]
    }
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