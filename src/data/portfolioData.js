export const personalInfo = {
  initials: 'NA',
  name: 'Neeraj Agrawal',
  availability: 'Open to Opportunities',
  title: 'Aspiring Full-Stack Developer | AI/ML Enthusiast',
  intro:
    'I build modern web applications and intelligent software solutions by combining full-stack development with AI-powered technologies.',
  email: 'neerajagrawal689@gmail.com',
  phone: '+91 8302447032',
  location: 'Bharatpur, Rajasthan, India',
  github: 'https://github.com/Neerajagrawal689',
  linkedin: 'https://linkedin.com/in/neeraj-agrawal-a38630363',
  // Set VITE_RESUME_URL in .env to override, or place your PDF at public/Neeraj_Agrawal_Resume.pdf
  resumeUrl: import.meta.env.VITE_RESUME_URL || '/Neeraj_Agrawal_Resume.pdf',
  // Set to a local image path in public/ (e.g., '/profile.jpg') to replace the portrait placeholder
  profileImageUrl: null,
};

export const aboutHighlights = [
  { label: 'Degree', value: 'B.Tech CSE – 2028' },
  { label: 'Academic', value: 'CGPA – 8.49' },
  { label: 'Experience', value: 'IIT Ropar Internship' },
  { label: 'Engineering', value: 'Full-Stack Development' },
  { label: 'Specialization', value: 'AI/ML Development' },
];

export const aboutData = {
  introduction: [
    'I am Neeraj Agrawal, a B.Tech Computer Science Engineering student at Engineering College Bharatpur (Rajasthan Technical University) with a strong focus on full-stack web development, backend engineering, and applied AI/ML workflows.',
    'Through my internships at Vicharanashala Lab (IIT Ropar) & ANNAM.AI and Edunet Foundation & IBM SkillsBuild, I have gained hands-on experience building modular React interfaces, interactive educational modules, RESTful backend services, and NLP-driven applications.',
  ],
  technicalInterests: [
    'Full-Stack Web Architecture (MERN Stack)',
    'Scalable Backend Development & RESTful APIs',
    'Natural Language Processing (NLP) & Sentiment Analysis',
    'AI-Powered Developer Tools & Codebase Understanding',
  ],
  developmentInterests: [
    'Component-Driven UI Engineering & Reusability',
    'Interactive Learning & Visualization Interfaces',
    'Clean Code, Data Structures & Object-Oriented Design',
    'Debugging, Troubleshooting & Reliable System Design',
  ],
  careerGoals:
    'Seeking software engineering and full-stack or AI/ML internship and entry-level opportunities where I can contribute to production web applications, build reliable backend systems, and apply intelligent software solutions to real-world problems.',
};

export const educationTimeline = [
  {
    id: 'btech-cse',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science Engineering',
    institution: 'Engineering College Bharatpur',
    university: 'Rajasthan Technical University',
    duration: '2024–2028',
    cgpa: '8.49/10',
    location: 'Bharatpur, Rajasthan, India',
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used for software engineering, algorithms, and data workflows.',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'C++', iconKey: 'cpp' },
      { name: 'Java', iconKey: 'java' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Component-driven user interfaces, responsive layouts, and modern styling.',
    skills: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Server-side architectures, databases, and scalable API engineering.',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'REST APIs', iconKey: 'api' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI/ML',
    description: 'Natural language processing workflows, preprocessing, and model evaluation.',
    skills: [
      { name: 'NLP', iconKey: 'nlp' },
      { name: 'Sentiment Analysis', iconKey: 'sentiment' },
      { name: 'Data Preprocessing', iconKey: 'preprocessing' },
      { name: 'Model Evaluation', iconKey: 'evaluation' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, testing, deployment, and development environments.',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'Vercel', iconKey: 'vercel' },
    ],
  },
];

export const projectsData = [
  {
    id: 'pybe-platform',
    name: 'PyBe Platform – Case Study Engine',
    shortName: 'PyBe Platform',
    category: 'Open Source Development',
    thumbnailType: 'pybe',
    technologies: ['React.js', 'JavaScript', 'MERN Stack'],
    shortDescription:
      "Contributed to IIT Ropar's open-source educational platform by developing modular React components and interactive learning case studies.",
    overview:
      "PyBe Platform is IIT Ropar's open-source educational platform focused on interactive programming and problem-solving case studies. As part of the Vicharanashala Lab (IIT Ropar) & ANNAM.AI internship, I engineered reusable frontend modules and stateful progression workflows.",
    problemStatement:
      'Interactive educational case studies required consistent navigation, reusable UI building blocks, and stateful progression across multi-step learning beats without duplicating presentation logic.',
    solution:
      'Developed 15+ modular React components and implemented a unified slideshow engine with stateful progression logic and a Sticky Progress Toolbar, enabling smooth navigation across interactive iteration case studies.',
    keyContributions: [
      'Contributed 15+ modular React components.',
      'Developed interactive iteration case studies.',
      'Implemented unified slideshow engine.',
      'Added stateful progression logic.',
      'Worked on UI reusability improvements.',
    ],
    highlights: ['PR #106', 'PR #133'],
    architecture: [
      'Modular React component hierarchy designed for curriculum-wide reuse.',
      'Unified slideshow engine managing beat-by-beat state transitions.',
      'Sticky Progress Toolbar synchronized with stateful lesson progression.',
    ],
    // Configure real URLs and screenshots when ready
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
  },
  {
    id: 'codebase-intelligence',
    name: 'Codebase Intelligence – AI Software Understanding Platform',
    shortName: 'Codebase Intelligence',
    category: 'AI-Powered Developer Tool',
    thumbnailType: 'code-editor',
    technologies: [
      'React.js',
      'Python',
      'Flask',
      'Turso',
      'Gemini API',
      'Tree-sitter',
      'NetworkX',
      'Scikit-learn',
      'React Flow',
    ],
    shortDescription:
      'An AI-powered software understanding platform designed to analyze complex GitHub repositories and help developers understand unfamiliar codebases through automated code analysis and intelligent exploration.',
    overview:
      'Codebase Intelligence combines static AST parsing, dependency graph modeling, and LLM reasoning to transform unfamiliar GitHub repositories into interactive architecture maps, symbol explorers, and context-aware Q&A.',
    problemStatement:
      'Onboarding onto large or unfamiliar repositories is time-consuming because developers must manually trace file structures, symbol definitions, and cross-module dependencies.',
    solution:
      'Built an end-to-end analysis pipeline using Tree-sitter for AST parsing, NetworkX for dependency graph construction, React Flow for interactive architecture visualization, and Gemini API for context-aware Q&A backed by code references.',
    keyContributions: [
      'GitHub Repository Analysis.',
      'Automated Codebase Understanding.',
      'Architecture Visualization.',
      'Function and Class Exploration.',
      'Dependency Analysis.',
      'Code Quality Analysis.',
      'AI-Powered Codebase Q&A.',
      'Context-aware answers with code references.',
    ],
    highlights: ['AST + Graph + AI', 'Interactive Explorer'],
    architecture: [
      'Ingestion & Parsing: Flask backend parses repository files using Tree-sitter.',
      'Graph & Quality Analysis: NetworkX models module dependencies alongside Scikit-learn analysis and Turso storage.',
      'Interactive Frontend: React.js & React Flow render interactive architecture diagrams and code-referenced AI Q&A via Gemini API.',
    ],
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
  },
  {
    id: 'civixfix',
    name: 'CivixFix – Civic Grievance & Reporting Platform',
    shortName: 'CivixFix',
    category: 'Full-Stack Civic Tech',
    thumbnailType: 'civixfix',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'RESTful APIs'],
    shortDescription:
      'A full-stack civic technology application designed to simplify public issue reporting.',
    overview:
      'CivixFix is a MERN-stack civic grievance and reporting platform that connects citizens with local administrators through location-tagged issue submissions, optimized media uploads, and real-time status tracking.',
    problemStatement:
      'Public issue reporting workflows are often fragmented, lack accurate location context, suffer from heavy unoptimized image uploads, and offer limited visibility into resolution progress.',
    solution:
      'Engineered a full-stack React, Node.js, Express, and MongoDB application featuring geo-tagging, client-side image compression, secure RESTful APIs, an administrative management dashboard, and real-time status tracking.',
    keyContributions: [
      'Geo-tagging.',
      'Image compression.',
      'Responsive interface.',
      'Administrative dashboard.',
      'Secure RESTful endpoints.',
      'Real-time status tracking.',
    ],
    highlights: ['MERN Stack', 'Geo-Tagged Reporting'],
    architecture: [
      'Responsive React.js client with geo-tagging and image compression before upload.',
      'Express.js & Node.js RESTful API layer with structured validation and security.',
      'MongoDB persistence powering citizen status tracking and the administrative dashboard.',
    ],
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
  },
  {
    id: 'ai-mental-health-chatbot',
    name: 'AI Mental Health Chatbot',
    shortName: 'AI Mental Health Chatbot',
    category: 'AI & NLP Application',
    thumbnailType: 'chatbot',
    technologies: ['Python', 'NLP', 'HTML5', 'CSS3', 'JavaScript'],
    shortDescription:
      'A responsive conversational web application supporting mental wellness scenarios using NLP-based processing and sentiment classification.',
    overview:
      'Developed as a capstone project during the Edunet Foundation & IBM SkillsBuild AI/ML internship, this conversational web application applies NLP preprocessing and sentiment classification to support users across multiple mental wellness scenarios.',
    problemStatement:
      'Providing accessible, responsive conversational support requires accurate intent and sentiment classification alongside graceful error handling across varied user inputs.',
    solution:
      'Built a Python NLP pipeline for text preprocessing and sentiment classification paired with a clean, responsive HTML5, CSS3, and JavaScript conversational interface.',
    keyContributions: [
      'Conversational interface.',
      'NLP pipelines.',
      'Sentiment classification.',
      'Multiple mental wellness scenarios.',
      'Error handling.',
    ],
    highlights: ['IBM SkillsBuild Capstone', 'NLP & Sentiment'],
    architecture: [
      'Responsive HTML5, CSS3, and JavaScript chat interface.',
      'Python NLP preprocessing and sentiment classification pipeline.',
      'Scenario routing and resilient error handling for conversational stability.',
    ],
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
  },
];

export const experienceTimeline = [
  {
    id: 'iit-ropar-intern',
    role: 'Full-Stack & AI Intern',
    organization: 'Vicharanashala Lab (IIT Ropar) & ANNAM.AI',
    duration: 'June 2026 – September 2026',
    mode: 'Remote',
    highlight: 'PR #106 and PR #133',
    responsibilities: [
      'Architected the Ultimate Merge frontend interface.',
      'Developed the interactive Cricket Chase iteration module.',
      'Authored two mentor-reviewed pull requests.',
      'Implemented Sticky Progress Toolbar.',
      'Contributed to a 17-beat learning curriculum.',
      'Completed AI and MERN coursework.',
    ],
  },
  {
    id: 'edunet-ibm-intern',
    role: 'AI / ML Intern',
    organization: 'Edunet Foundation & IBM SkillsBuild',
    duration: 'February 2026',
    mode: 'Remote',
    highlight: '60+ Hours AI Curriculum & Capstone',
    responsibilities: [
      'Completed 60+ hours of AI curriculum.',
      'Studied NLP algorithms.',
      'Worked on data preprocessing.',
      'Learned model evaluation.',
      'Developed AI Mental Health Chatbot capstone project.',
    ],
  },
];

export const certificationsData = [
  {
    id: 'ibm-ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'February 2026',
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'edunet-ai',
    title: 'Edunet Artificial Intelligence',
    issuer: 'IBM SkillsBuild & Edunet Foundation',
    date: 'February 2026',
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'nptel-python',
    title: 'The Joy of Computing Using Python',
    issuer: 'NPTEL',
    date: '2025',
    credentialUrl: null,
    certificateImageUrl: null,
  },
  {
    id: 'udemy-cpp',
    title: 'C++ Programming Masterclass',
    issuer: 'Udemy',
    date: '2025',
    credentialUrl: null,
    certificateImageUrl: null,
  },
];

export const contactConfig = {
  heading: "Let's Build Something Great Together.",
  description: 'Feel free to reach out for opportunities, collaborations and professional discussions.',
  endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
};
