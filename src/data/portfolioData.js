export const PROFILE = {
  name: 'Qasim',
  fullName: 'Qasim Ali',
  email: 'qasimali251204@gmail.com',
  gmailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=qasimali251204@gmail.com',
  phone: '+92 341 6276564',
  whatsappUrl: 'https://wa.me/923416276564',
  location: 'Arifwala, Punjab, Pakistan',
  github: 'https://github.com/qasimali2512',
  linkedin: 'https://www.linkedin.com/in/qasimali2512/',
  cvUrl: `${import.meta.env.BASE_URL}Qasim-Ali-CV.pdf`,
  photo: `${import.meta.env.BASE_URL}profile.jpg`,
  availability: 'Available for work',
  roles: [
    'Agentic AI Engineer',
    'LLM Evaluation Specialist',
    'Full-Stack AI Developer',
    'AI Automation Architect',
  ],
};

export const DIFFERENTIATORS = [
  {
    num: '01',
    title: 'LLM Evaluation & Observability',
    tag: 'NOT JUST PROMPTING',
    desc: 'Every agent and RAG pipeline is measured with DeepEval, RAGAS, LangSmith, and Langfuse — tracking groundedness, latency, and trace-level failures before production.',
    tools: ['LangSmith', 'Langfuse', 'DeepEval', 'RAGAS'],
  },
  {
    num: '02',
    title: 'Human-in-the-Loop & Guardrails',
    tag: 'SAFE AUTONOMY',
    desc: 'Production agents need control. I design approval gates, structured outputs, and runtime guardrails so AI workflows never act blindly on critical tasks.',
    tools: ['Guardrails', 'Agent Tracing', 'Human-in-the-Loop'],
  },
  {
    num: '03',
    title: 'Hybrid Static + AI Systems',
    tag: 'DETERMINISTIC + LLM',
    desc: 'In CodeLensAI, I pair deterministic Python AST, Ruff, and Black analysis with LLM reasoning — giving reliable, repeatable engineering insights.',
    tools: ['Python AST', 'Ruff & Black', 'OpenAI / Claude'],
  },
  {
    num: '04',
    title: 'End-to-End Ownership',
    tag: 'API TO CLOUD',
    desc: 'From multi-agent orchestration (LangGraph, CrewAI, AutoGen) and FastAPI/PostgreSQL backends to Docker, AWS, Azure, and GitHub Actions CI/CD.',
    tools: ['FastAPI', 'PostgreSQL', 'Docker', 'AWS / Azure'],
  },
];

export const DOORS = [
  {
    id: 'agentic-ai',
    navLabel: 'Agentic AI',
    title: 'Agentic AI & Systems',
    plateTitle: 'AGENTIC AI',
    subtitle: 'MULTI-AGENT WORKFLOWS & TOOL USE',
    color: '#1e3c68',
    colorLight: '#2c5694',
    colorDark: '#122643',
    accent: '#68a4ff',
    description:
      'Autonomous multi-agent systems, tool-integrated LLM pipelines, and hybrid static + AI architectures built for production reliability.',
    bullets: [
      'LangGraph, LangChain, CrewAI & AutoGen orchestration',
      'OpenAI, Gemini & Claude multi-model routing',
      'Human-in-the-Loop (HITL) approval stages',
      'Hybrid Python AST + LLM code intelligence',
      'Asynchronous FastAPI & PostgreSQL backends',
    ],
    projects: [
      {
        tag: 'AI-POWERED CODE REVIEW & ANALYSIS',
        name: 'CodeLensAI',
        subtitle: 'Static AST + LLM code intelligence platform',
        description:
          'Developed an AI-powered platform for automated code review, quality analysis, complexity detection, and security scanning with GitHub repository integration.',
        stack: ['FastAPI', 'React', 'Python AST', 'PostgreSQL', 'OpenAI', 'GitHub API', 'Docker'],
        screenTheme: 'emerald-editorial',
        screenEyebrow: 'PYTHON AST · OPENAI · RUFF',
        screenHeadline: 'CodeLensAI',
        screenSub: 'Automated code review, complexity & security scanning',
        screenMetric: 'FastAPI · PostgreSQL · Docker',
        highlights: [
          'Built static-analysis components using Python AST and pattern detection',
          'Automated code cleaning and formatting with Ruff and Black',
          'Integrated LLM-powered code review and GitHub repository analysis',
        ],
      },
      {
        tag: 'LOCAL AI CODING AGENT',
        name: 'CodeJARVIS',
        subtitle: 'Local-first autonomous coding assistant',
        description:
          'A local-first coding assistant that turns natural-language requests into structured development tasks and keeps project context in local SQLite memory.',
        stack: ['Python', 'Ollama', 'SQLite', 'Agentic AI'],
        screenTheme: 'dark-terminal',
        screenEyebrow: 'LOCAL AGENT · OLLAMA',
        screenHeadline: 'CodeJARVIS',
        screenSub: 'Autonomous task planning & local context memory',
        screenMetric: '100% Local · Zero Cloud Lock-in',
        highlights: [
          'Natural-language to structured task decomposition',
          'Persistent SQLite project context memory',
          'Offline-capable local model inference',
        ],
      },
    ],
  },
  {
    id: 'llm-eval',
    navLabel: 'LLM Eval',
    title: 'LLM Evaluation & Guardrails',
    plateTitle: 'LLM EVAL',
    subtitle: 'MEASURABLE, TRACED & GUARDED AI',
    color: '#5a7b61',
    colorLight: '#77a080',
    colorDark: '#384e3d',
    accent: '#7ee0a3',
    description:
      'What separates reliable AI products from fragile demos: automated LLM evaluation, agent tracing, RAG benchmarking, and runtime guardrails.',
    bullets: [
      'LLM evaluation suites with DeepEval & RAGAS',
      'End-to-end agent tracing in LangSmith & Langfuse',
      'Hallucination, faithfulness & context-recall scoring',
      'Runtime guardrails & structured output validation',
      'RAG pipelines with vector search & grounding checks',
    ],
    projects: [
      {
        tag: 'EVALUATION & OBSERVABILITY STACK',
        name: 'LLM Eval, Tracing & Guardrails',
        subtitle: 'Production quality gates for Agents & RAG',
        description:
          'Systematic evaluation and observability workflow for multi-agent and RAG systems using LangSmith, Langfuse, DeepEval, and RAGAS to catch regressions before release.',
        stack: ['LangSmith', 'Langfuse', 'DeepEval', 'RAGAS', 'Guardrails', 'RAG'],
        screenTheme: 'sage-grid',
        screenEyebrow: 'OBSERVABILITY · QUALITY GATES',
        screenHeadline: 'Measured AI Reliability',
        screenSub: 'Trace every agent step, score every RAG response',
        screenMetric: 'LangSmith · Langfuse · DeepEval · RAGAS',
        highlights: [
          'Automated faithfulness, relevance, and context-precision metrics',
          'Step-by-step agent latency and tool-call tracing',
          'Guardrails and human-in-the-loop fallbacks for high-stakes outputs',
        ],
      },
    ],
  },
  {
    id: 'full-stack',
    navLabel: 'Full-Stack',
    title: 'Full-Stack & Mobile',
    plateTitle: 'FULL-STACK',
    subtitle: 'FROM FASTAPI & REACT TO FLUTTER',
    color: '#463e66',
    colorLight: '#60558b',
    colorDark: '#2c2642',
    accent: '#a794ff',
    description:
      'End-to-end web and mobile applications built with FastAPI, Django, React, TypeScript, Flutter, and relational/cloud databases.',
    bullets: [
      'FastAPI & Django REST APIs with JWT authentication',
      'React, JavaScript & TypeScript responsive interfaces',
      'Flutter & Dart cross-platform mobile applications',
      'PostgreSQL, SQLAlchemy & Supabase data layers',
      'Firebase authentication, messaging & real-time sync',
    ],
    projects: [
      {
        tag: 'MOBILE & AI APPLICATION',
        name: 'Online Virtual Classroom',
        subtitle: 'Flutter classroom with AI lecture summarization',
        description:
          'Developed a virtual classroom application with authentication, messaging, attendance, and video features, enhanced with AI-powered lecture summarization and smart note generation.',
        stack: ['Flutter', 'Dart', 'Firebase', 'AI Summarization'],
        screenTheme: 'violet-studio',
        screenEyebrow: 'FLUTTER · FIREBASE · AI',
        screenHeadline: 'Virtual Classroom AI',
        screenSub: 'Live attendance, messaging & smart AI lecture notes',
        screenMetric: 'Flutter · Dart · Firebase',
        highlights: [
          'Authentication, real-time messaging, attendance, and video features',
          'Integrated AI-powered lecture summarization and smart note generation',
          'Responsive UI backed by Firebase services',
        ],
      },
      {
        tag: 'FULL-STACK WEB PLATFORM',
        name: 'CodeLensAI Studio',
        subtitle: 'PostgreSQL + FastAPI + React workspace',
        description:
          'Full-stack developer workspace featuring JWT authentication, asynchronous analysis pipelines, and PostgreSQL-backed project and issue tracking.',
        stack: ['FastAPI', 'React', 'PostgreSQL', 'SQLAlchemy', 'JWT'],
        screenTheme: 'amber-mobile',
        screenEyebrow: 'FASTAPI · POSTGRESQL',
        screenHeadline: 'CodeLensAI Studio',
        screenSub: 'Async code analysis, issue tracking & auth workflows',
        screenMetric: 'REST API · JWT · SQLAlchemy',
        highlights: [
          'Asynchronous processing for repository-scale analysis',
          'Secure JWT authentication and project workflows',
          'Clean PostgreSQL schema with SQLAlchemy',
        ],
      },
    ],
  },
  {
    id: 'automation',
    navLabel: 'Automation',
    title: 'AI Automation & Cloud',
    plateTitle: 'AUTOMATION',
    subtitle: 'N8N WORKFLOWS, DOCKER & CI/CD',
    color: '#9c5222',
    colorLight: '#c46a2f',
    colorDark: '#633313',
    accent: '#ff9d5c',
    description:
      'Multi-model automation workflows and cloud-ready deployments using n8n, webhooks, Docker, AWS, Microsoft Azure, and GitHub Actions.',
    bullets: [
      'n8n multi-step AI & webhook orchestration',
      'Multi-model text + AI image generation pipelines',
      'Human-in-the-Loop review before publishing',
      'Docker containerization & GitHub Actions CI/CD',
      'AWS, Microsoft Azure, Vercel & Linux hosting',
    ],
    projects: [
      {
        tag: 'AGENTIC AUTOMATION',
        name: 'AI Social Media Automation System',
        subtitle: 'Multi-model content, visuals & human approval',
        description:
          'Designed an AI automation workflow for generating social media content and visual assets with human approval stages before publishing across platforms.',
        stack: ['n8n', 'LLMs', 'AI Image Generation', 'Webhooks', 'Social APIs'],
        screenTheme: 'copper-flow',
        screenEyebrow: 'N8N · MULTI-MODEL · HITL',
        screenHeadline: 'AI Social Automation',
        screenSub: 'Generate text & visuals with human approval gates',
        screenMetric: 'n8n · Webhooks · Social APIs',
        highlights: [
          'Multi-model workflows for text generation, image generation & review',
          'Human approval stages before publishing generated content',
          'Orchestrated AI models, APIs, and webhooks with n8n',
        ],
      },
    ],
  },
];

export const TIMELINE = [
  {
    year: '2026',
    range: 'JUN 2026 — AUG 2026',
    role: 'AI / ML & Agentic AI Intern',
    org: 'Spadasoft',
    summary:
      'Focused on AI, Machine Learning, and Agentic AI engineering — developing practical intelligent applications, LLM workflows, and embeddings.',
    bullets: [
      'Developed and integrated LLM-powered features, AI workflows, and automation components',
      'Worked with Python-based AI services, APIs, embeddings, and model integrations',
      'Contributed to AI/ML testing, debugging, and deployment workflows with dev teams',
    ],
  },
  {
    year: '2025',
    range: 'JUN 2025 — AUG 2026',
    role: 'Software Engineer Intern',
    org: 'Spadasoft',
    summary:
      'Software engineering internship focused on practical application development, REST API integrations, and production engineering practices.',
    bullets: [
      'Built backend and application features with clean, maintainable code',
      'Worked on API integrations, debugging, and collaborative software workflows',
      'Strengthened system design and problem-solving in a production team',
    ],
  },
  {
    year: '2024',
    range: '2024 — PRESENT',
    role: 'Independent Agentic AI & Full-Stack Builder',
    org: 'Production AI Projects',
    summary:
      'Built end-to-end AI products combining Agentic AI, LLM evaluation, static analysis, and full-stack engineering.',
    bullets: [
      'Shipped CodeLensAI (FastAPI, Python AST, Ruff/Black, OpenAI, Docker)',
      'Built AI Social Media Automation (n8n, multi-model, Human-in-the-Loop) & Virtual Classroom (Flutter, AI)',
    ],
  },
  {
    year: '2023',
    range: "'23 — PRESENT",
    role: 'B.S. in Computer Science',
    org: 'COMSATS University Islamabad, Sahiwal Campus',
    summary:
      'Pursuing Bachelor of Science in Computer Science with a focus on Artificial Intelligence, system design, and software architecture.',
    bullets: [
      'Strong foundation in algorithms, databases, and software engineering',
      'Applying academic theory to real-world Agentic AI and full-stack systems',
    ],
  },
];

export const SERVICES = [
  {
    num: '01',
    title: 'Agentic AI & Multi-Agent Systems',
    desc: 'Custom autonomous AI agents using LangGraph, LangChain, CrewAI, and AutoGen with tool calling, memory, and Human-in-the-Loop approval gates.',
    tags: ['LangGraph', 'CrewAI', 'AutoGen', 'Tool Calling'],
  },
  {
    num: '02',
    title: 'LLM Evaluation & Guardrails',
    desc: 'Systematic evaluation, agent tracing, and safety guardrails using LangSmith, Langfuse, DeepEval, and RAGAS so your AI works reliably in production.',
    tags: ['LangSmith', 'Langfuse', 'DeepEval', 'RAGAS'],
  },
  {
    num: '03',
    title: 'RAG & Knowledge Assistants',
    desc: 'Context-aware document & database retrieval pipelines with semantic vector search, embeddings, and hallucination checks.',
    tags: ['RAG', 'Vector DBs', 'Embeddings', 'Guardrails'],
  },
  {
    num: '04',
    title: 'AI Voice & Lead Automation',
    desc: 'AI voice agents, lead generation platforms, and n8n multi-model workflows that automate outreach, content, and business operations.',
    tags: ['AI Voice Agent', 'n8n', 'Webhooks', 'Lead Gen'],
  },
  {
    num: '05',
    title: 'Full-Stack Web & Mobile Apps',
    desc: 'End-to-end products with FastAPI, Django, React, TypeScript, PostgreSQL, Flutter, and Firebase — from architecture to deployment.',
    tags: ['FastAPI', 'React', 'Flutter', 'PostgreSQL'],
  },
  {
    num: '06',
    title: 'Cloud, Docker & CI/CD Deployment',
    desc: 'Containerized AI services and automated deployment pipelines on Docker, AWS, Microsoft Azure, Vercel, and GitHub Actions.',
    tags: ['Docker', 'AWS', 'Azure', 'GitHub Actions'],
  },
];

export const ALL_PROJECTS = [
  {
    num: '01',
    name: 'AI Lead Generation Platform',
    type: 'AGENTIC AI · PYTHON',
    desc: 'Automated AI-powered lead discovery, enrichment, and outreach platform built with Python and intelligent agent workflows.',
    stack: ['Python', 'AI Agents', 'LLMs', 'Automation'],
    github: 'https://github.com/qasimali2512/AI-Lead-Generation-Platform',
  },
  {
    num: '02',
    name: 'AI Social Manager',
    type: 'AGENTIC AUTOMATION',
    desc: 'Multi-model AI social media automation system for content generation, AI visuals, Human-in-the-Loop approval, and publishing.',
    stack: ['JavaScript', 'n8n', 'LLMs', 'Webhooks', 'Social APIs'],
    github: 'https://github.com/qasimali2512/Ai-Social-Manager',
  },
  {
    num: '03',
    name: 'AI Voice Agent',
    type: 'CONVERSATIONAL VOICE AI',
    desc: 'Real-time AI voice agent capable of natural spoken interaction, tool execution, and automated task handling.',
    stack: ['JavaScript', 'Voice AI', 'LLMs', 'Real-Time APIs'],
    github: 'https://github.com/qasimali2512/AI-Voice-Agent',
  },
  {
    num: '04',
    name: 'CodeLensAI — AI Code Reviewer',
    type: 'HYBRID AST + LLM REVIEWER',
    desc: 'AI-powered code review and analysis platform combining Python AST static analysis, Ruff/Black formatting, OpenAI review, and GitHub repo scanning.',
    stack: ['FastAPI', 'React', 'Python AST', 'PostgreSQL', 'OpenAI', 'Docker'],
    github: 'https://github.com/qasimali2512/Ai-code-reviewer',
  },
  {
    num: '05',
    name: 'Online Meeting App',
    type: 'REAL-TIME COLLABORATION',
    desc: 'Online meeting and virtual classroom application with authentication, messaging, attendance, and real-time video features.',
    stack: ['JavaScript', 'Flutter / Web', 'Firebase', 'Real-Time Video'],
    github: 'https://github.com/qasimali2512/online-meeting-app',
  },
  {
    num: '06',
    name: 'CodeJARVIS',
    type: 'LOCAL AI CODING AGENT',
    desc: 'Local-first autonomous coding assistant that turns natural-language requests into structured development tasks with persistent SQLite memory.',
    stack: ['Python', 'Ollama', 'SQLite', 'Agentic AI'],
    github: 'https://github.com/qasimali2512',
  },
];

export const TOOLKIT = [
  {
    title: 'AI Agentic & Frameworks',
    items: ['LangGraph', 'LangChain', 'CrewAI', 'AutoGen', 'OpenAI', 'Gemini', 'Claude', 'RAG', 'Multi-Agent Systems', 'Human-in-the-Loop'],
  },
  {
    title: 'LLM Eval & Observability',
    items: ['LangSmith', 'Langfuse', 'DeepEval', 'RAGAS', 'LLM Evaluation', 'Agent Tracing', 'Guardrails', 'Prompt Engineering'],
  },
  {
    title: 'Backend, Frontend & Mobile',
    items: ['Python', 'TypeScript', 'JavaScript', 'Dart', 'C++', 'FastAPI', 'Django', 'React', 'Flutter', 'PostgreSQL', 'SQLAlchemy', 'Supabase', 'JWT Auth'],
  },
  {
    title: 'Automation & Cloud',
    items: ['n8n', 'Webhooks', 'Docker', 'AWS', 'Microsoft Azure', 'Vercel', 'Linux', 'CI/CD', 'GitHub Actions', 'Python AST', 'Ruff & Black'],
  },
];
