export type SkillCategory = 'all' | 'fullstack' | 'devops' | 'ai' | 'data';
export type ProjectCategory = 'all' | 'ai' | 'fullstack' | 'devops' | 'hackathon';

export interface MetricItem {
  value: string;
  label: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  badge: string;
  badgeTone: 'sky' | 'emerald' | 'violet' | 'slate';
  category: Exclude<SkillCategory, 'all'>;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  badge: string;
  badgeTone: 'sky' | 'emerald' | 'violet' | 'slate';
  categories: Exclude<ProjectCategory, 'all'>[];
  description: string;
  tags: string[];
  link?: { label: string; url: string };
}

export interface TalkItem {
  title: string;
  venue: string;
  badge: string;
  badgeTone: 'sky' | 'emerald' | 'violet';
  category: 'talk' | 'lecture';
  description: string;
  tags: string[];
  links?: { label: string; url: string }[];
}

export interface LinkedInPostItem {
  urn: string;
  embedUrl: string;
  postUrl: string;
}

export const PROFILE = {
  name: 'Rohan Jagadeeswaran',
  initials: 'RJ',
  location: 'Bengaluru, India',
  email: 'rohanjcce@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rohan-j-ba489b19b/',
  github: 'https://github.com/rohan-cce',
  resumeUrl: '/assets/Rohan_Jagadeeswaran.pdf',
  headlineRoles: [
    'Senior Fullstack Engineer',
    'DevOps & Platform / SRE',
    'AI Systems Engineer',
    'Hackathon Builder',
  ],
};

export const METRICS: MetricItem[] = [
  {
    value: '3.5+ Yrs + 1 Yr',
    label: 'Full-time at SAP Ariba + 1 yr intern at Quinbay (BliBli)',
  },
  {
    value: 'Multi-Region',
    label: 'High-throughput production APIs with zero-downtime SLA',
  },
  {
    value: '1,388+ Days',
    label: 'Continuous daily learning & problem-solving streak',
  },
  {
    value: '5+ Modules',
    label: 'Cross-team Gatling perf suites & ELK observability platform',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Developer Associate & DevOps Engineer',
    company: 'SAP Ariba',
    location: 'Bengaluru, India',
    period: 'July 2023 – Present (3.5+ yrs)',
    type: 'Full-Time',
    bullets: [
      'Designed and shipped production REST APIs for Service Entry Sheet (SES) workflows using Java and Spring Boot, sustaining high-throughput peak traffic across global data centers with zero-downtime SLA.',
      'Sole owner of product-wide performance testing — authored Gatling load scripts covering 5+ cross-team modules to proactively surface latency regressions and throughput bottlenecks before each regional rollout.',
      'Built the team’s ELK Stack observability platform from scratch (Elasticsearch, Logstash, Kibana) with real-time alerting and SLA dashboards — serving as the primary incident triage tool across the team.',
      'Owned and maintained Azure DevOps CI/CD pipelines for 2 concurrent projects with staged zero-downtime rollouts across multi-region data centers; automated Kubernetes infrastructure provisioning via YAML manifests and shell scripts.',
      'Led security remediations to meet SAP compliance standards and authored infrastructure patterns and deployment runbooks adopted team-wide.',
    ],
  },
  {
    role: 'Open Source Lab Lead',
    company: 'Tamilnadu Java User Group (TN JUG)',
    location: 'Bengaluru, India',
    period: 'Jan 2026 – Present',
    type: 'Leadership',
    bullets: [
      'Leading the open-source engineering lab; currently shipping TNEBooks — a platform delivering free, high-quality study material to Tamil Nadu government school students regardless of socio-economic background.',
      'Architecting and maintaining SQL Builder (org.tamilnadujug:sql-builder), a framework-independent, zero-dependency Java 17+ fluent SQL client alternative to Spring JDBC Client and MyBatis.',
      'Conducting hands-on Java & Spring Boot workshops across engineering colleges (PSNA, SECE, VET).',
    ],
  },
  {
    role: 'Software Development Engineer Intern – Backend',
    company: 'Quinbay Technologies (BliBli)',
    location: 'Bengaluru / Remote',
    period: 'July 2022 – July 2023 (1 yr)',
    type: 'Internship',
    bullets: [
      'Built event-driven backend features for B2C and Corporate Travel products serving millions of users on BliBli (one of Indonesia’s largest e-commerce platforms).',
      'Delivered asynchronous order processing flows via Apache Kafka using Java, Spring Boot, MongoDB, PostgreSQL, and Redis on GCP; managed Jenkins-based deployments in Agile sprints.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages & Core Systems',
    badge: 'Fullstack',
    badgeTone: 'sky',
    category: 'fullstack',
    description: 'Production distributed backends, JVM internals (Java 17–21+), scripting, and data pipelines.',
    tags: ['Java (17/21+)', 'Python', 'JavaScript', 'SQL', 'Shell / Bash'],
  },
  {
    title: 'Web & Microservice Frameworks',
    badge: 'Fullstack',
    badgeTone: 'sky',
    category: 'fullstack',
    description: 'End-to-end web applications, RESTful APIs, microservices, and modern frontend interfaces.',
    tags: ['Spring Boot', 'Node.js', 'Vue.js', 'Angular', 'HTML5 / CSS3', 'Feign Client'],
  },
  {
    title: 'Cloud, Containers & CI/CD',
    badge: 'DevOps',
    badgeTone: 'emerald',
    category: 'devops',
    description: 'Multi-region zero-downtime rollouts, Kubernetes automation, and enterprise CI/CD pipelines.',
    tags: ['Kubernetes', 'Docker', 'Azure DevOps', 'GCP', 'Jenkins', 'SAP BTP', 'AWS (CloudWatch/SSM)'],
  },
  {
    title: 'Observability & Event Streaming',
    badge: 'SRE',
    badgeTone: 'emerald',
    category: 'devops',
    description: 'Built ELK stack from scratch for SLA dashboards and incident triage; async Kafka architectures.',
    tags: ['Elasticsearch', 'Logstash', 'Kibana', 'Apache Kafka', 'Prometheus / Sentry'],
  },
  {
    title: 'AI, ML & Agentic Systems',
    badge: 'AI / ML',
    badgeTone: 'violet',
    category: 'ai',
    description: 'M.Tech AI & DS research and hackathon prototypes bridging LLMs, MCP tools, anomaly detection, and RL.',
    tags: [
      'Scikit-learn',
      'LSTM & Random Forest',
      'Isolation Forest',
      'Reinforcement Learning',
      'Model Context Protocol (MCP)',
      'Google Cloud ADK',
      'Pandas / NumPy',
    ],
  },
  {
    title: 'Databases & Quality Engineering',
    badge: 'Data & Perf',
    badgeTone: 'slate',
    category: 'data',
    description: 'High-throughput relational/NoSQL stores, caching, load benchmarking, and code quality gates.',
    tags: ['PostgreSQL', 'MongoDB', 'Redis', 'SAP HANA DB', 'Gatling (Perf)', 'JUnit', 'SonarQube', 'Postman'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Cloud Cost Optimiser',
    subtitle: 'M.Tech Thesis · IIIT Dharwad (2025–Present)',
    badge: 'AI + FinOps',
    badgeTone: 'violet',
    categories: ['ai', 'devops'],
    description:
      'Cross-cloud FinOps engine normalizing AWS/Azure/OCI telemetry to the FOCUS 1.2 canonical schema. Combines deterministic multi-signal detection, Isolation Forest / LSTM anomaly detection, 3-component ML confidence scoring, LLM plain-English explanations, and a policy-gated AI remediation agent (dry-run + human-in-loop via AWS SSM / Azure CLI).',
    tags: ['Python', 'Isolation Forest / LSTM', 'RL / Agents', 'FOCUS 1.2', 'AWS / Azure'],
  },
  {
    title: 'Agentic Self-Healing SRE (MCP Bridge)',
    subtitle: 'DevCarnival Conference Talk & Live Demo',
    badge: 'AI Agents · MCP',
    badgeTone: 'violet',
    categories: ['ai', 'devops'],
    description:
      'Vendor-agnostic blueprint bridging Sentry crash traces and Prometheus metrics with AI coding agents via a Python Model Context Protocol (MCP) server. Diagnoses a memory leak in a Spring Boot microservice, applies a bounded Caffeine LRU cache fix, verifies under load, and prepares a human-in-the-loop PR.',
    tags: ['Python MCP Server', 'Java / Spring Boot', 'Sentry', 'Prometheus'],
  },
  {
    title: 'Google Cloud ADK × SAP Hackathon',
    subtitle: 'Hackathon Prototype · Agentic AI',
    badge: 'Hackathon',
    badgeTone: 'emerald',
    categories: ['ai', 'hackathon'],
    description:
      'Built an agentic AI prototype using Google Cloud Agent Development Kit (ADK) tailored for SAP enterprise workflows, demonstrating rapid prototyping and multi-step tool orchestration under hackathon constraints.',
    tags: ['Google Cloud ADK', 'Python', 'AI Agents'],
    link: {
      label: 'GitHub Repo',
      url: 'https://github.com/rohan-cce/google-cloud-adk-sap-hackathon-project',
    },
  },
  {
    title: 'Drive Cart',
    subtitle: 'Distributed Microservices E-Commerce',
    badge: 'Fullstack',
    badgeTone: 'sky',
    categories: ['fullstack'],
    description:
      'Event-driven e-commerce platform with asynchronous order processing via Apache Kafka topics, service discovery and inter-service calls via Feign Client, MongoDB persistence, and a Vue.js storefront.',
    tags: ['Java', 'Spring Boot', 'Apache Kafka', 'MongoDB', 'Vue.js'],
  },
  {
    title: 'SQL Builder (org.tamilnadujug:sql-builder)',
    subtitle: 'Open Source Java Library · JDK 17+',
    badge: 'Open Source',
    badgeTone: 'emerald',
    categories: ['fullstack', 'devops'],
    description:
      'Framework-independent, zero-dependency Java 17+ fluent SQL client designed as a simpler, type-safe alternative to Spring JDBC Client and MyBatis — supporting queries, batching, stored procedures, and transactions across Spring Boot & Quarkus.',
    tags: ['Java 17+', 'JDBC', 'Maven', 'Zero-Dependency'],
    link: {
      label: 'Demo Repo',
      url: 'https://github.com/rohan-cce/sql-builder-demo',
    },
  },
  {
    title: 'TNEBooks (TN JUG Open Source Lab)',
    subtitle: 'Jan 2026 – Present · Open Source Lab Lead',
    badge: 'Social Impact',
    badgeTone: 'emerald',
    categories: ['fullstack'],
    description:
      'Leading open-source engineering at Tamilnadu Java User Group to ship TNEBooks — delivering free, high-quality study material to Tamil Nadu government school students regardless of socio-economic background.',
    tags: ['Open Source', 'Java / Web', 'Community'],
  },
  {
    title: 'PySafe',
    subtitle: 'Automated URL & File Threat Scanner',
    badge: 'Security',
    badgeTone: 'slate',
    categories: ['devops'],
    description:
      'URL and file threat scanner integrating 70+ antivirus engines via the VirusTotal API, featuring an automated verdict scoring pipeline and structured threat reporting.',
    tags: ['Python', 'VirusTotal API', 'Security Automation'],
  },
  {
    title: 'Productivity Hub — 1,388+ Day Streak',
    subtitle: 'Feb 2023 – Dec 2026 · Continuous Execution',
    badge: 'Consistency',
    badgeTone: 'sky',
    categories: ['hackathon'],
    description:
      'Publicly logged 1,388+ consecutive days of daily analytical, algorithmic, and problem-solving practice across Elevate, Lumosity, Brilliant, and Chess alongside full-time production engineering.',
    tags: ['1,388+ Days', 'Daily Discipline', 'Systems Thinking'],
    link: {
      label: 'View Streak Log',
      url: 'https://github.com/rohan-cce/productivity-hub',
    },
  },
];

export const TALKS: TalkItem[] = [
  {
    title: 'Agentic Self-Healing: From 2:00 AM Alert to Merged Pull Request',
    venue: 'DevCarnival Conference Talk & Live Demo',
    badge: 'Conference Talk',
    badgeTone: 'violet',
    category: 'talk',
    description:
      'Demonstrated how to bridge Sentry error tracking and Prometheus/Datadog metrics with AI coding agents via the Model Context Protocol (MCP) — triaging a live Spring Boot memory leak and opening a verified PR.',
    tags: ['MCP', 'Agentic SRE', 'Spring Boot', 'Sentry / Prometheus'],
  },
  {
    title: 'The Java You Write Is Not the Java That Runs',
    venue: '30–45 Min Technical Deep Dive',
    badge: 'JVM Internals',
    badgeTone: 'sky',
    category: 'talk',
    description:
      'Explored how modern Java (21+) evolves from expressive syntax (Records, Pattern Matching, Virtual Threads) down to JVM memory layout, JDK 24/27 Compact Object Headers (64-bit), and hardware-aware CPU intrinsics.',
    tags: ['Java 21–27', 'Compact Object Headers', 'JVM Intrinsics'],
  },
  {
    title: 'Generative AI & Applied LLM Workflows',
    venue: 'GenAI Technical Session',
    badge: 'AI Session',
    badgeTone: 'violet',
    category: 'lecture',
    description:
      'Hands-on session covering practical Generative AI patterns, LLM integration, and building AI-assisted engineering workflows.',
    tags: ['GenAI', 'LLMs', 'Applied AI'],
  },
  {
    title: 'Spring Boot Backend Engineering Class',
    venue: 'Sri Eshwar College of Engineering (SECE)',
    badge: 'Guest Class',
    badgeTone: 'emerald',
    category: 'lecture',
    description:
      'Multi-session training on production-style REST APIs, dependency injection, persistence, and Spring Boot microservices.',
    tags: ['Java', 'Spring Boot', 'REST APIs'],
    links: [{ label: 'SECE Training Repo', url: 'https://github.com/rohan-cce/springboot-training-sece' }],
  },
  {
    title: 'Java & Object-Oriented Architecture Lab',
    venue: 'PSNA College of Engineering (OSL)',
    badge: 'Guest Lecture',
    badgeTone: 'emerald',
    category: 'lecture',
    description:
      'Hands-on Open Source Lab session guiding students through clean OOP design, domain modeling, and extensible Java systems.',
    tags: ['Java', 'OOP Design', 'Open Source Lab'],
    links: [{ label: 'PSNA OSL Repo', url: 'https://github.com/rohan-cce/Rohan-PSNA-OSL' }],
  },
  {
    title: 'Core Java & Hands-On Problem Solving Workshop',
    venue: 'VET Institution',
    badge: 'Workshop',
    badgeTone: 'sky',
    category: 'lecture',
    description:
      'Interactive Java workshop focused on language fundamentals, clean coding practices, and live problem-solving.',
    tags: ['Java', 'Workshop', 'Mentorship'],
    links: [{ label: 'VET Workshop Repo', url: 'https://github.com/rohan-cce/java-workshop-vet' }],
  },
  {
    title: 'Data Structures & Algorithms Session',
    venue: 'Technical Class & Coding Prep',
    badge: 'DSA Class',
    badgeTone: 'sky',
    category: 'lecture',
    description:
      'Structured problem-solving session covering core data structures, algorithmic patterns, and Java implementation.',
    tags: ['DSA', 'Java', 'Algorithms'],
    links: [{ label: 'DSA Session Repo', url: 'https://github.com/rohan-cce/dsa-session' }],
  },
];

const LINKEDIN_POST_URNS = [
  '7519971743323668481',
  '7504421328888705024',
  '7497176649189486592',
  '7454159354313850880',
  '7444010514629914624',
  '7425424789390974994',
  '7394456499877535744',
  '7369352180690001920',
  '7331117297324949504',
  '7307390494613848064',
  '7296770161653489664',
  '7265078098239320064',
];

export const LINKEDIN_POSTS: LinkedInPostItem[] = LINKEDIN_POST_URNS.map((urn) => ({
  urn,
  embedUrl: `https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${urn}?collapsed=1`,
  postUrl: `https://www.linkedin.com/feed/update/urn:li:ugcPost:${urn}/`,
}));

export const ARCHIVE_ITEMS = [
  {
    title: 'CLI Quiz Apps (Node.js)',
    description: 'Early interactive CLI quizzes (Indian Railways Quiz & Self-Quiz) built in Nov 2020.',
    url: 'https://github.com/rohan-cce/cliQuiz-trains-tanay-pratap',
    linkLabel: 'GitHub Source',
  },
];

