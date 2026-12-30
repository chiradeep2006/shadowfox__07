const BASE = import.meta.env.BASE_URL;

export const PROFILE = {
  name: 'Chiradeep B',
  brandMark: 'CHIRADEEP B.',
  concept: "THE DEVELOPER'S UNIVERSE",
  degree: 'B.Tech Computer Science and Engineering',
  university: 'Amrita Vishwa Vidyapeetham, Chennai',
  statusLabel: 'LEARNING & BUILDING',
  statusDetail: 'ShadowFox UI/UX Evaluation · Undergraduate CS Student',
  heroIntro:
    'Computer Science student exploring the intersection of technology, intelligent systems and creative problem solving.',
  githubUrl: 'https://github.com/chiradeep2006',
  linkedinUrl: 'https://www.linkedin.com/in/chiradeep-b-75133a37b/',
};

export const DESIGN_SYSTEM_TOKENS = [
  { label: 'Canvas', value: '#F4F1EA', role: 'Warm Off-White' },
  { label: 'Graphite', value: '#161614', role: 'Primary Ink' },
  { label: 'Silver', value: '#7E7C74', role: 'Technical Meta' },
  { label: 'Electric Orange', value: '#FF4D00', role: 'Signature Accent' },
];

export const JOURNEY_STAGES = [
  {
    index: '01',
    phase: 'FOUNDATIONS',
    title: 'Thinking in logic & structure',
    description:
      'Building core computational fluency through C, Java, and Python as part of my B.Tech Computer Science and Engineering studies at Amrita Vishwa Vidyapeetham, Chennai.',
    focus: ['C', 'Java', 'Python', 'Problem Decomposition'],
  },
  {
    index: '02',
    phase: 'WEB INTERFACES',
    title: 'Translating code into experience',
    description:
      'Shaping how software looks, feels, and responds using HTML, CSS, and JavaScript—bridging functional logic with clear hierarchy and thoughtful design.',
    focus: ['HTML', 'CSS', 'JavaScript', 'UI/UX Craft'],
  },
  {
    index: '03',
    phase: 'INTELLIGENT SYSTEMS',
    title: 'Exploring software that reasons',
    description:
      'Investigating Artificial Intelligence and Machine Learning through hands-on product concepts like SmartBuy AI and HybridAI, aiming to make complex decisions simpler.',
    focus: ['AI', 'Machine Learning', 'Gemini API', 'Decision Logic'],
  },
  {
    index: '04',
    phase: 'SYSTEMS & DEPTH',
    title: 'Understanding what runs beneath',
    description:
      'Diving into Operating Systems concepts through MyOS to build a grounded mental model of how hardware, memory, processes, and abstractions work together.',
    focus: ['Operating Systems', 'Low-Level Concepts', 'Architecture'],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    code: 'SYS.01',
    label: 'PROGRAMMING',
    summary: 'Core languages used for coursework, algorithmic thinking, and building software.',
    items: [
      {
        name: 'C',
        note: 'Procedural logic, memory awareness & systems fundamentals',
        tag: 'SYSTEMS',
        icon: 'cpu',
      },
      {
        name: 'Java',
        note: 'Object-oriented design, structured abstractions & lab work',
        tag: 'OOP',
        icon: 'layers',
      },
      {
        name: 'Python',
        note: 'Rapid prototyping, scripting & AI/ML exploration',
        tag: 'AI / SCRIPT',
        icon: 'terminal',
      },
    ],
  },
  {
    id: 'web',
    code: 'SYS.02',
    label: 'WEB DEVELOPMENT',
    summary: 'Crafting clear, responsive, and interactive interfaces for the modern browser.',
    items: [
      {
        name: 'HTML',
        note: 'Semantic document architecture & accessible structure',
        tag: 'STRUCTURE',
        icon: 'code',
      },
      {
        name: 'CSS',
        note: 'Editorial layouts, responsive grids & visual polish',
        tag: 'DESIGN',
        icon: 'palette',
      },
      {
        name: 'JavaScript',
        note: 'Interactive logic, state handling & dynamic web apps',
        tag: 'LOGIC',
        icon: 'braces',
      },
    ],
  },
  {
    id: 'interests',
    code: 'SYS.03',
    label: 'TECHNICAL INTERESTS',
    summary: 'Curiosity-driven domains that guide my independent reading and projects.',
    items: [
      {
        name: 'Artificial Intelligence',
        note: 'Applied assistants, reasoning workflows & human-centered AI',
        tag: 'EXPLORING',
        icon: 'sparkles',
      },
      {
        name: 'Machine Learning',
        note: 'Pattern discovery, model evaluation & intelligent automation',
        tag: 'EXPLORING',
        icon: 'network',
      },
      {
        name: 'Software Development',
        note: 'Turning ideas into reliable, structured & maintainable products',
        tag: 'BUILDING',
        icon: 'box',
      },
      {
        name: 'Operating Systems',
        note: 'Processes, memory models & how software meets hardware',
        tag: 'STUDYING',
        icon: 'hardDrive',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'smartbuy-ai',
    number: '01',
    title: 'SmartBuy AI',
    subtitle: 'Intelligent Shopping Researcher & Comparison Platform',
    layout: 'editorial-spread',
    category: 'FULL-STACK · AI WEB APP',
    repoStatus: 'verified',
    githubUrl: 'https://github.com/chiradeep2006/SMART_BUY_AI',
    shortDescription:
      'A full-stack product discovery and comparison platform designed to replace ad-biased rankings with transparent, weighted suitability scoring and Gemini-powered shopping assistance.',
    overview:
      'SmartBuy AI structures product research across 20 shopping categories using a deterministic mathematical scoring engine instead of sponsored listings. It supports side-by-side specification comparisons, objective review synthesis, and instant switching across 11 Indian languages.',
    techStack: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Google Gemini AI',
      'i18next',
      'Recharts',
    ],
    techNote: 'Verified from public GitHub repository README.',
    highlights: [
      {
        label: 'Scoring Model',
        value: '35% Price · 30% Specs · 20% Reviews · 15% Value',
      },
      {
        label: 'Localization',
        value: '11 Indian languages (English, Hindi, Tamil & more)',
      },
      {
        label: 'Categories',
        value: '20 structured shopping categories',
      },
      {
        label: 'AI Assistant',
        value: 'Natural-language query parsing & review synthesis',
      },
    ],
    image: `${BASE}images/project-smartbuy.jpg`,
    imageAlt:
      'Minimalist architectural studio composition representing SmartBuy AI with matte cream slabs, graphite blocks, optical glass prisms, and taut electric orange calibration lines',
    scoringWeights: [
      { factor: 'Price Suitability', weight: '35%' },
      { factor: 'Spec Suitability', weight: '30%' },
      { factor: 'Review Quality', weight: '20%' },
      { factor: 'Value for Money', weight: '15%' },
    ],
  },
  {
    id: 'hybrid-ai',
    number: '02',
    title: 'HybridAI',
    subtitle: 'Exploring Combined Intelligent Workflows',
    layout: 'asymmetric-split',
    category: 'AI CONCEPT · EXPLORATION',
    repoStatus: 'unpublished',
    githubUrl: null,
    shortDescription:
      'An experimental project exploring how structured logic and intelligent AI capabilities can work together inside a single, approachable software workflow.',
    overview:
      'HybridAI reflects my curiosity about combining deterministic engineering principles with flexible AI reasoning. The repository is not yet publicly listed on GitHub, so this showcase focuses strictly on the project concept and design direction without inventing unverified metrics or stack claims.',
    techStack: [],
    techNote: 'Implementation details & stack will be linked once the repository is published publicly.',
    highlights: [
      {
        label: 'Status',
        value: 'Private / Not yet published on GitHub',
      },
      {
        label: 'Focus Area',
        value: 'Artificial Intelligence & Software Design',
      },
      {
        label: 'Core Question',
        value: 'How can structured software logic complement AI flexibility?',
      },
    ],
    image: `${BASE}images/project-hybridai.jpg`,
    imageAlt:
      'Sculptural conceptual render representing HybridAI: an organic translucent glass ribbon intersecting a rigid matte graphite lattice with a subtle electric orange core',
  },
  {
    id: 'my-os',
    number: '03',
    title: 'MyOS',
    subtitle: 'Custom Operating System Project',
    layout: 'obsidian-monograph',
    category: 'SYSTEMS · LOW-LEVEL STUDY',
    repoStatus: 'unpublished',
    githubUrl: null,
    shortDescription:
      'A personal operating system project built out of deep curiosity for what happens beneath high-level applications—from system foundations to core OS abstractions.',
    overview:
      'Most modern software runs comfortably on top of layers we rarely inspect. MyOS is my exploration into operating systems engineering, aimed at turning classroom theory into tangible understanding. The repository is not yet publicly available on GitHub, so no unverified low-level specs or benchmark figures are listed here.',
    techStack: [],
    techNote: 'Exact toolchain and repository link will be added once published publicly.',
    highlights: [
      {
        label: 'Status',
        value: 'Private / Not yet published on GitHub',
      },
      {
        label: 'Focus Area',
        value: 'Operating Systems & Computer Architecture',
      },
      {
        label: 'Motivation',
        value: 'Demystifying how hardware and software coordinate',
      },
    ],
    image: `${BASE}images/project-myos.jpg`,
    imageAlt:
      'Dark obsidian macro architectural render representing MyOS with concentric anodized titanium bus rings, silicon wafer planes, and thin electric orange signal illumination',
  },
];

export const VERIFIED_GITHUB_ARCHIVE = [
  {
    name: 'SubGuard-AI',
    language: 'JavaScript',
    note: 'AI-powered subscription tracking & financial insights platform with Google Gemini integration.',
    url: 'https://github.com/chiradeep2006/SubGuard-AI',
    liveUrl: 'https://sub-guard-ai-sz2a.vercel.app',
  },
  {
    name: 'AI-Product-Recognition',
    language: 'Python',
    note: 'Public Python repository exploring AI-assisted product recognition.',
    url: 'https://github.com/chiradeep2006/AI-Product-Recognition',
    liveUrl: null,
  },
  {
    name: 'C-programming',
    language: 'C',
    note: 'Structured practice and fundamentals written in C.',
    url: 'https://github.com/chiradeep2006/C-programming',
    liveUrl: null,
  },
  {
    name: 'ooplab',
    language: 'Java',
    note: 'Object-oriented programming laboratory exercises in Java.',
    url: 'https://github.com/chiradeep2006/ooplab',
    liveUrl: null,
  },
];

export const BEYOND_TOPICS = [
  {
    id: 'ai',
    index: '01',
    title: 'Artificial Intelligence',
    kicker: 'CURIOSITY',
    statement: 'Designing systems that clarify human choices instead of overwhelming them.',
    detail:
      'Drawn to practical, transparent AI—understanding where intelligent tools genuinely help and where simple, deterministic rules remain stronger.',
    coordinate: 'AREA / AI.SYS',
  },
  {
    id: 'software',
    index: '02',
    title: 'Building Software',
    kicker: 'CRAFT',
    statement: 'Moving from an open question to something people can actually click and use.',
    detail:
      'Enjoying the full loop of breaking a messy idea down, structuring clean modules, and refining small interface details until the whole feels effortless.',
    coordinate: 'AREA / ENG.DEV',
  },
  {
    id: 'tech',
    index: '03',
    title: 'Exploring New Technologies',
    kicker: 'MOMENTUM',
    statement: 'Staying experimental, questioning defaults, and learning in the open.',
    detail:
      'Whether trying a new web tooling concept, an AI SDK, or an unconventional layout grid, experimentation is how curiosity turns into skill.',
    coordinate: 'AREA / LAB.EXP',
  },
  {
    id: 'os',
    index: '04',
    title: 'How Operating Systems Work',
    kicker: 'FIRST PRINCIPLES',
    statement: 'Peeling back every abstraction until silicon and software shake hands.',
    detail:
      'Fascinated by the quiet choreography underneath every app—how processes share time, how memory stays organized, and how systems remain reliable.',
    coordinate: 'AREA / OS.CORE',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Toolkit', href: '#skills', index: '02' },
  { label: 'Projects', href: '#projects', index: '03' },
  { label: 'Beyond', href: '#beyond', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
];
