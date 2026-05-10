export type Lang = 'es' | 'en';

export const translations = {
  es: {
    meta: {
      title: 'Notadou — Donde tus ideas repentinas cobran vida',
      description: 'Captura tus ideas al instante, organízalas por categorías y encuéntralas cuando las necesites. Gratis para siempre.',
    },
    hero: {
      download: 'Descargar',
      badge: 'Gratis. Sin trampas.',
      h1Before: 'Donde tus ideas',
      h1Highlight: 'repentinas',
      h1After: 'cobran vida.',
      body: 'Captura lo que se te ocurre en segundos. Organízalo. Encuéntralo.',
      body2: 'Sin fricción, sin distracciones.',
      cta: 'Descárgala gratis',
      platform: 'Disponible para Android e iOS',
      mockupHeader: 'Mis notas',
      mockupSubheader: '4 ideas capturadas hoy',
      mockupSearch: 'Buscar notas...',
      mockupNotes: [
        { tag: 'Idea', color: 'bg-coral/10 text-coral', title: 'App para rastrear hábitos', time: 'Ahora' },
        { tag: 'Trabajo', color: 'bg-ink/8 text-muted', title: 'Rediseñar el onboarding del dashboard', time: '2h' },
        { tag: 'Personal', color: 'bg-ink/8 text-muted', title: 'Llamar al dentista', time: 'Ayer' },
      ],
    },
    problem: {
      label: 'El problema',
      h2: ['Las mejores ideas aparecen', 'en el momento menos oportuno.'],
      body: 'Mientras manejas. En la ducha. Justo antes de dormir. Y cuando por fin tienes tiempo de anotarlas… ya no las recuerdas.',
      pains: [
        'La idea llega en 3 segundos. Buscar dónde escribirla toma 30.',
        'Notas regadas entre apps, papeles y chats. Nunca encuentras nada.',
        'Las apps complejas te piden demasiado. Abandonas antes de empezar.',
      ],
    },
    features: {
      label: 'Funciones',
      h2: ['Todo lo que necesitas.', 'Nada que no.'],
      items: [
        {
          tag: 'Velocidad',
          title: 'Captura en segundos',
          body: 'Abre la app, toca el botón y escribe. Sin categorías obligatorias, sin formularios. La idea queda guardada antes de que se te olvide.',
        },
        {
          tag: 'Organización',
          title: 'Categorías y etiquetas',
          body: 'Agrupa tus notas como más te funcione. Trabajo, personal, ideas, proyectos — crea las categorías que necesites y cambia a la que quieras.',
        },
        {
          tag: 'Búsqueda',
          title: 'Encuentra cualquier cosa',
          body: 'Busca por palabras clave en el título o el cuerpo de tus notas. Lo que escribiste hace seis meses aparece al instante.',
        },
      ],
    },
    howItWorks: {
      label: 'Cómo funciona',
      h2: 'Simple por diseño.',
      steps: [
        { num: '01', title: 'Abre Notadou', body: 'Un toque desde tu pantalla de inicio. En menos de un segundo estás listo para escribir.' },
        { num: '02', title: 'Escribe tu idea', body: 'Toca el botón rojo, escribe lo que se te vino a la mente. Añade una categoría si quieres, o no — tú decides.' },
        { num: '03', title: 'Encuéntrala siempre', body: 'Filtra por categoría o busca por palabras. Tu nota aparece al instante, cuando la necesitas.' },
      ],
    },
    cta: {
      badge: 'Más de <strong class="text-ink">500 personas</strong> ya capturan sus ideas',
      h2: '¿Tienes una idea ahora mismo?',
      body: 'Descarga Notadou gratis y empieza a capturar todo lo que se te ocurre. Sin suscripciones, sin anuncios.',
      footer: 'Gratis · Sin anuncios · Sin suscripciones',
    },
    footer: {
      privacy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
      copy: 'Hecho con calma.',
    },
  },
  en: {
    meta: {
      title: 'Notadou — Where your sudden ideas come to life',
      description: 'Capture your ideas instantly, organize them by category and find them when you need them. Free forever.',
    },
    hero: {
      download: 'Download',
      badge: 'Free. No tricks.',
      h1Before: 'Where your',
      h1Highlight: 'sudden',
      h1After: 'ideas come to life.',
      body: 'Capture what comes to mind in seconds. Organize it. Find it.',
      body2: 'No friction, no distractions.',
      cta: 'Download for free',
      platform: 'Available for Android and iOS',
      mockupHeader: 'My notes',
      mockupSubheader: '4 ideas captured today',
      mockupSearch: 'Search notes...',
      mockupNotes: [
        { tag: 'Idea', color: 'bg-coral/10 text-coral', title: 'App to track habits', time: 'Now' },
        { tag: 'Work', color: 'bg-ink/8 text-muted', title: 'Redesign the dashboard onboarding', time: '2h' },
        { tag: 'Personal', color: 'bg-ink/8 text-muted', title: 'Call the dentist', time: 'Yesterday' },
      ],
    },
    problem: {
      label: 'The problem',
      h2: ['The best ideas appear', 'at the worst possible time.'],
      body: "While driving. In the shower. Right before falling asleep. And when you finally have time to write them down… you can't remember them.",
      pains: [
        'The idea comes in 3 seconds. Finding where to write it takes 30.',
        'Notes scattered across apps, papers and chats. You never find anything.',
        'Complex apps ask too much of you. You quit before you even start.',
      ],
    },
    features: {
      label: 'Features',
      h2: ['Everything you need.', "Nothing you don't."],
      items: [
        {
          tag: 'Speed',
          title: 'Capture in seconds',
          body: "Open the app, tap the button and write. No mandatory categories, no forms. The idea is saved before you forget it.",
        },
        {
          tag: 'Organization',
          title: 'Categories and tags',
          body: "Group your notes however works for you. Work, personal, ideas, projects — create the categories you need and switch freely.",
        },
        {
          tag: 'Search',
          title: 'Find anything',
          body: 'Search by keyword in the title or body of your notes. What you wrote six months ago appears instantly.',
        },
      ],
    },
    howItWorks: {
      label: 'How it works',
      h2: 'Simple by design.',
      steps: [
        { num: '01', title: 'Open Notadou', body: "One tap from your home screen. In less than a second you're ready to write." },
        { num: '02', title: 'Write your idea', body: "Tap the red button, write what came to mind. Add a category if you want, or don't — you decide." },
        { num: '03', title: 'Always find it', body: 'Filter by category or search by keywords. Your note appears instantly, whenever you need it.' },
      ],
    },
    cta: {
      badge: 'Over <strong class="text-ink">500 people</strong> are already capturing their ideas',
      h2: 'Got an idea right now?',
      body: 'Download Notadou for free and start capturing everything that comes to mind. No subscriptions, no ads.',
      footer: 'Free · No ads · No subscriptions',
    },
    footer: {
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
      copy: 'Made with calm.',
    },
  },
} as const;

export type Translations = typeof translations;
export type T = Translations[Lang];
