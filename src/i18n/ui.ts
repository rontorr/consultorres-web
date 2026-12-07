/**
 * Textos de interfaz y de las páginas generales (Inicio, Servicios, Nosotros, Contacto).
 * El contenido largo (servicios TorrDesk, líneas de consultoría, casos, blog, legal)
 * vive en archivos Markdown dentro de src/content/.
 */
const es = {
  meta: {
    defaultTitle: 'Consultorres | Consultoría TI y plataformas TorrDesk',
    defaultDescription:
      'Consultoría estratégica de TI para la gerencia (CIO as a Service, gobierno TI, selección de ERP y rescate de proyectos SAP) y plataformas gestionadas TorrDesk VDI y TorrDesk GLPI.',
  },
  nav: {
    home: 'Inicio',
    services: 'Servicios',
    consulting: 'Consultoría TI',
    vdi: 'TorrDesk VDI',
    glpi: 'TorrDesk GLPI',
    cases: 'Casos',
    blog: 'Blog',
    about: 'Nosotros',
    contact: 'Contacto',
    menu: 'Menú',
    skip: 'Saltar al contenido',
    langSwitch: 'English',
    langSwitchShort: 'EN',
  },
  cta: {
    primary: 'Agendar diagnóstico',
    demo: 'Solicitar demo',
    quote: 'Solicitar cotización',
    whatsapp: 'Escribir por WhatsApp',
    email: 'Escribir un correo',
    learnMore: 'Ver más',
    allServices: 'Ver todos los servicios',
    allCases: 'Ver todos los casos',
    allPosts: 'Ver todos los artículos',
    readCase: 'Leer el caso',
    readPost: 'Leer artículo',
    back: 'Volver',
    whatsappMessage: 'Hola, vengo de consultorres.com y quisiera información sobre sus servicios.',
  },
  footer: {
    blurb:
      'Consultoría de TI para la gerencia y plataformas gestionadas para que tu operación funcione desde cualquier lugar.',
    services: 'Servicios',
    company: 'Empresa',
    contact: 'Contacto',
    privacy: 'Política de privacidad y términos',
    rights: 'Todos los derechos reservados.',
  },
  home: {
    eyebrow: 'Consultoría TI · Plataformas gestionadas',
    title: 'Tecnología alineada a los resultados de tu negocio',
    lead:
      'Ayudamos a la gerencia general y financiera a invertir mejor en TI: estrategia, gobierno, ERP y proyectos críticos. Y operamos plataformas propias para que tus equipos trabajen seguros desde cualquier lugar.',
    diagramAlt:
      'Modelo de Consultorres: personas, procesos y tecnología integrados alrededor de los datos',
    pillars: [
      'Independientes de fabricantes',
      'Experiencia en ERP y SAP',
      'Plataformas propias gestionadas',
      'Foco en resultados de negocio',
    ],
    servicesEyebrow: 'Qué hacemos',
    servicesTitle: 'Tres formas de ayudarte',
    servicesLead:
      'Asesoría estratégica cuando hay decisiones importantes que tomar, y plataformas listas para usar cuando necesitas resolver la operación del día a día.',
    serviceCards: {
      consulting: {
        title: 'Consultoría y planeamiento de TI',
        text: 'CIO as a Service, gobierno TI, selección de ERP por procesos críticos y dirección o rescate de proyectos SAP y core.',
      },
      vdi: {
        title: 'TorrDesk VDI',
        text: 'Tu ERP y tus aplicaciones cliente-servidor desde el navegador. Sin VPN, sin instalaciones y con seguridad Zero Trust.',
      },
      glpi: {
        title: 'TorrDesk GLPI',
        text: 'Mesa de servicio ITIL e inventario de activos de TI gestionados en la nube, listos para tu equipo de soporte.',
      },
    },
    approachEyebrow: 'Cómo trabajamos',
    approachTitle: 'Personas, procesos y tecnología, alrededor de tus datos',
    approachLead:
      'Ninguna tecnología funciona sola. Cada proyecto empieza por entender tu negocio y termina cuando el cambio está adoptado por tu gente.',
    steps: [
      { title: 'Diagnóstico', text: 'Entendemos tu situación actual, riesgos, costos y prioridades del negocio.' },
      { title: 'Hoja de ruta', text: 'Definimos qué hacer, en qué orden, con qué presupuesto y cómo medir el avance.' },
      { title: 'Ejecución', text: 'Dirigimos proveedores y proyectos, o implementamos nuestras plataformas.' },
      { title: 'Acompañamiento', text: 'Medimos resultados, ajustamos y transferimos conocimiento a tu equipo.' },
    ],
    casesEyebrow: 'Resultados',
    casesTitle: 'Casos de éxito',
    blogEyebrow: 'Ideas',
    blogTitle: 'Desde nuestro blog',
  },
  servicesPage: {
    metaTitle: 'Servicios de consultoría TI y plataformas TorrDesk',
    metaDescription:
      'CIO as a Service, planeamiento estratégico y gobierno de TI, selección de ERP, dirección de proyectos SAP, y plataformas gestionadas TorrDesk VDI y GLPI.',
    eyebrow: 'Servicios',
    title: 'Consultoría y planeamiento estratégico de TI',
    lead:
      'Ayudamos a la gerencia general y financiera a alinear la inversión tecnológica con los resultados del negocio, con liderazgo ejecutivo de TI, gobierno y criterios objetivos para las decisiones críticas.',
    consultingTitle: 'Líneas de consultoría especializada',
    outcomes: 'Qué obtienes',
    deliverables: 'Entregables típicos',
    platformsEyebrow: 'Plataformas propias',
    platformsTitle: 'Plataformas gestionadas TorrDesk',
    platformsLead:
      'Además de la asesoría estratégica, operamos plataformas propias que resuelven problemas concretos de la operación, con implementación, soporte y mejora continua incluidos.',
  },
  serviceDetail: {
    problemsTitle: 'El problema',
    benefitsTitle: 'Beneficios clave',
    howTitle: 'Cómo funciona',
    compatTitle: 'Funciona con',
    faqTitle: 'Preguntas frecuentes',
    ctaTitle: '¿Lo vemos funcionando con tu caso?',
    ctaText: 'Agenda una demo de 30 minutos. Te mostramos la plataforma con un escenario parecido al tuyo.',
  },
  casesPage: {
    metaTitle: 'Casos de éxito',
    metaDescription: 'Resultados reales de proyectos de consultoría TI y plataformas TorrDesk.',
    eyebrow: 'Casos de éxito',
    title: 'Resultados que podemos mostrar',
    lead: 'Algunos proyectos en los que acompañamos a nuestros clientes. Por confidencialidad, algunos nombres se omiten.',
    challenge: 'Reto',
    results: 'Resultados',
    sector: 'Sector',
    services: 'Servicios',
    sample: 'Caso de ejemplo',
    empty: 'Pronto publicaremos nuestros casos de éxito.',
  },
  blogPage: {
    metaTitle: 'Blog',
    metaDescription: 'Artículos sobre estrategia de TI, ERP, acceso remoto seguro y gestión de servicios.',
    eyebrow: 'Blog',
    title: 'Ideas para decidir mejor sobre tecnología',
    lead: 'Artículos prácticos para gerentes y líderes de TI.',
    empty: 'Pronto publicaremos nuestros primeros artículos.',
    by: 'Por',
  },
  aboutPage: {
    metaTitle: 'Nosotros',
    metaDescription: 'Conoce al equipo de Consultorres y nuestra forma de trabajar.',
    eyebrow: 'Nosotros',
    title: 'Consultores de TI que hablan el idioma del negocio',
    lead:
      'Consultorres nace para ayudar a las empresas a tomar mejores decisiones de tecnología, con independencia de fabricantes y con experiencia real dirigiendo áreas de TI y proyectos críticos.',
    // PENDIENTE: reemplazar por la historia real de la empresa
    story: [
      'Durante años vimos a empresas invertir en tecnología sin una estrategia clara: proyectos de ERP que se alargan, proveedores que deciden por el cliente y áreas de TI absorbidas por la operación diaria.',
      'Por eso combinamos dos cosas: consultoría estratégica para la gerencia, y plataformas propias gestionadas que resuelven problemas concretos de la operación.',
    ],
    valuesTitle: 'Lo que nos guía',
    values: [
      { title: 'Independencia', text: 'Recomendamos lo que conviene al cliente, no lo que conviene a un fabricante.' },
      { title: 'Resultados medibles', text: 'Cada iniciativa tiene objetivos de negocio, indicadores y responsables claros.' },
      { title: 'Transparencia', text: 'Comunicamos riesgos y avances tal como son, a tiempo para decidir.' },
      { title: 'Transferencia', text: 'Dejamos capacidades instaladas en tu equipo, no dependencia.' },
    ],
    teamTitle: 'Equipo',
    // PENDIENTE: datos reales del equipo
    team: [
      { name: 'PENDIENTE: Nombre', role: 'Socio fundador', bio: 'PENDIENTE: breve biografía, años de experiencia, cargos previos y sectores.' },
    ],
    certsTitle: 'Certificaciones y alianzas',
    // PENDIENTE: certificaciones reales
    certs: [] as string[],
  },
  contactPage: {
    metaTitle: 'Contacto',
    metaDescription: 'Conversemos sobre tu proyecto de TI. Escríbenos o agenda una reunión.',
    eyebrow: 'Contacto',
    title: 'Conversemos sobre tu proyecto',
    lead: 'Cuéntanos qué necesitas y te respondemos en menos de un día hábil.',
    channelsTitle: 'Canales directos',
    booking: 'Agendar una reunión',
    bookingText: 'Elige un horario de 30 minutos en nuestra agenda.',
    location: 'Ubicación',
    form: {
      name: 'Nombre y apellido',
      company: 'Empresa',
      email: 'Correo corporativo',
      phone: 'Teléfono (opcional)',
      interest: 'Me interesa',
      interestOptions: ['Consultoría TI', 'TorrDesk VDI', 'TorrDesk GLPI', 'Otro'],
      message: '¿En qué te podemos ayudar?',
      consent: 'Acepto la política de privacidad y que me contacten sobre mi consulta.',
      submit: 'Enviar mensaje',
      sending: 'Enviando…',
      success: '¡Gracias! Recibimos tu mensaje y te responderemos pronto.',
      error: 'No pudimos enviar el mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.',
    },
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La página que buscas no existe o cambió de dirección.',
    back: 'Ir al inicio',
  },
};

export type UI = typeof es;

const en: UI = {
  meta: {
    defaultTitle: 'Consultorres | IT consulting and TorrDesk platforms',
    defaultDescription:
      'Strategic IT consulting for executives (CIO as a Service, IT governance, ERP selection and SAP project recovery) and managed TorrDesk VDI and TorrDesk GLPI platforms.',
  },
  nav: {
    home: 'Home',
    services: 'Services',
    consulting: 'IT consulting',
    vdi: 'TorrDesk VDI',
    glpi: 'TorrDesk GLPI',
    cases: 'Case studies',
    blog: 'Blog',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    skip: 'Skip to content',
    langSwitch: 'Español',
    langSwitchShort: 'ES',
  },
  cta: {
    primary: 'Book an assessment',
    demo: 'Request a demo',
    quote: 'Request a quote',
    whatsapp: 'Message us on WhatsApp',
    email: 'Send an email',
    learnMore: 'Learn more',
    allServices: 'See all services',
    allCases: 'See all case studies',
    allPosts: 'See all articles',
    readCase: 'Read the case',
    readPost: 'Read article',
    back: 'Back',
    whatsappMessage: 'Hi, I found you at consultorres.com and would like information about your services.',
  },
  footer: {
    blurb: 'IT consulting for executives and managed platforms so your business runs from anywhere.',
    services: 'Services',
    company: 'Company',
    contact: 'Contact',
    privacy: 'Privacy policy and terms',
    rights: 'All rights reserved.',
  },
  home: {
    eyebrow: 'IT consulting · Managed platforms',
    title: 'Technology aligned with your business results',
    lead:
      'We help CEOs and CFOs invest better in IT: strategy, governance, ERP and critical projects. And we run our own platforms so your teams can work securely from anywhere.',
    diagramAlt: 'Consultorres model: people, processes and technology integrated around data',
    pillars: [
      'Vendor independent',
      'ERP and SAP expertise',
      'Our own managed platforms',
      'Focused on business outcomes',
    ],
    servicesEyebrow: 'What we do',
    servicesTitle: 'Three ways we can help',
    servicesLead:
      'Strategic advice when important decisions are on the table, and ready-to-use platforms when you need to solve day-to-day operations.',
    serviceCards: {
      consulting: {
        title: 'IT consulting and planning',
        text: 'CIO as a Service, IT governance, ERP selection based on critical processes, and leadership or recovery of SAP and core projects.',
      },
      vdi: {
        title: 'TorrDesk VDI',
        text: 'Your ERP and client-server applications in the browser. No VPN, no installs, with Zero Trust security.',
      },
      glpi: {
        title: 'TorrDesk GLPI',
        text: 'ITIL service desk and IT asset inventory, managed in the cloud and ready for your support team.',
      },
    },
    approachEyebrow: 'How we work',
    approachTitle: 'People, processes and technology, around your data',
    approachLead:
      'No technology works on its own. Every project starts by understanding your business and ends when your people have adopted the change.',
    steps: [
      { title: 'Assessment', text: 'We understand your current situation, risks, costs and business priorities.' },
      { title: 'Roadmap', text: 'We define what to do, in what order, with what budget and how to measure progress.' },
      { title: 'Execution', text: 'We lead vendors and projects, or implement our platforms.' },
      { title: 'Follow-through', text: 'We measure results, adjust, and transfer knowledge to your team.' },
    ],
    casesEyebrow: 'Results',
    casesTitle: 'Case studies',
    blogEyebrow: 'Insights',
    blogTitle: 'From our blog',
  },
  servicesPage: {
    metaTitle: 'IT consulting services and TorrDesk platforms',
    metaDescription:
      'CIO as a Service, IT strategic planning and governance, ERP selection, SAP project leadership, and managed TorrDesk VDI and GLPI platforms.',
    eyebrow: 'Services',
    title: 'IT consulting and strategic planning',
    lead:
      'We help executive and finance leadership align technology investment with business results, through executive IT leadership, governance and objective criteria for critical decisions.',
    consultingTitle: 'Specialized consulting lines',
    outcomes: 'What you get',
    deliverables: 'Typical deliverables',
    platformsEyebrow: 'Our platforms',
    platformsTitle: 'Managed TorrDesk platforms',
    platformsLead:
      'Beyond strategic advice, we run our own platforms that solve specific operational problems, with implementation, support and continuous improvement included.',
  },
  serviceDetail: {
    problemsTitle: 'The problem',
    benefitsTitle: 'Key benefits',
    howTitle: 'How it works',
    compatTitle: 'Works with',
    faqTitle: 'Frequently asked questions',
    ctaTitle: 'Want to see it working with your case?',
    ctaText: 'Book a 30-minute demo. We will show you the platform with a scenario similar to yours.',
  },
  casesPage: {
    metaTitle: 'Case studies',
    metaDescription: 'Real results from IT consulting projects and TorrDesk platforms.',
    eyebrow: 'Case studies',
    title: 'Results we can show',
    lead: 'Some of the projects where we supported our clients. For confidentiality, some names are omitted.',
    challenge: 'Challenge',
    results: 'Results',
    sector: 'Industry',
    services: 'Services',
    sample: 'Sample case',
    empty: 'Case studies coming soon.',
  },
  blogPage: {
    metaTitle: 'Blog',
    metaDescription: 'Articles on IT strategy, ERP, secure remote access and service management.',
    eyebrow: 'Blog',
    title: 'Ideas for better technology decisions',
    lead: 'Practical articles for executives and IT leaders.',
    empty: 'Our first articles are coming soon.',
    by: 'By',
  },
  aboutPage: {
    metaTitle: 'About us',
    metaDescription: 'Meet the Consultorres team and the way we work.',
    eyebrow: 'About us',
    title: 'IT consultants who speak the language of business',
    lead:
      'Consultorres was founded to help companies make better technology decisions, independent from vendors and backed by real experience leading IT departments and critical projects.',
    story: [
      'For years we saw companies invest in technology without a clear strategy: ERP projects that drag on, vendors deciding on behalf of the client, and IT departments consumed by daily operations.',
      'That is why we combine two things: strategic consulting for leadership, and our own managed platforms that solve specific operational problems.',
    ],
    valuesTitle: 'What guides us',
    values: [
      { title: 'Independence', text: 'We recommend what is right for the client, not for a vendor.' },
      { title: 'Measurable results', text: 'Every initiative has business goals, metrics and clear owners.' },
      { title: 'Transparency', text: 'We report risks and progress as they are, in time to decide.' },
      { title: 'Knowledge transfer', text: 'We build capabilities in your team, not dependency.' },
    ],
    teamTitle: 'Team',
    team: [
      { name: 'PENDING: Name', role: 'Founding partner', bio: 'PENDING: short bio, years of experience, previous roles and industries.' },
    ],
    certsTitle: 'Certifications and partners',
    certs: [],
  },
  contactPage: {
    metaTitle: 'Contact',
    metaDescription: 'Let’s talk about your IT project. Write to us or book a meeting.',
    eyebrow: 'Contact',
    title: 'Let’s talk about your project',
    lead: 'Tell us what you need and we will reply within one business day.',
    channelsTitle: 'Direct channels',
    booking: 'Book a meeting',
    bookingText: 'Pick a 30-minute slot in our calendar.',
    location: 'Location',
    form: {
      name: 'Full name',
      company: 'Company',
      email: 'Work email',
      phone: 'Phone (optional)',
      interest: 'I am interested in',
      interestOptions: ['IT consulting', 'TorrDesk VDI', 'TorrDesk GLPI', 'Other'],
      message: 'How can we help?',
      consent: 'I accept the privacy policy and agree to be contacted about my inquiry.',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Thank you! We received your message and will get back to you soon.',
      error: 'We could not send your message. Please try again or message us on WhatsApp.',
    },
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved.',
    back: 'Go to home',
  },
};

export const ui = { es, en } as const;
