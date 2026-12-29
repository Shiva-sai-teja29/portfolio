export const profile = {
  name: 'Shiva Sai Teja Paripelli', mono: 'SP', photo: 'profile.jpg', location: 'Hyderabad, Telangana, India',
  headline: 'I build and operate Java and Spring Boot services for transportation and logistics.',
  summary: 'Software engineer with 3+ years on enterprise microservices for a Fortune 500 platform: REST APIs, Apache Kafka, SQL tuning, production observability and React frontends.',
  availability: 'Open to Backend / Full-Stack / AI Engineering roles',
  email: 'shivaparipelli29@gmail.com',
  github: 'https://github.com/Shiva-sai-teja29',
  linkedin: 'https://linkedin.com/in/paripelli-shiva-sai-teja-346668250',
};
export const stack = {
  backend: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate'],
  messaging: ['Apache Kafka (KRaft, DLT)'],
  data: ['Azure SQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  ops: ['AWS', 'Docker', 'Jenkins', 'Datadog', 'Splunk'],
};
// Empty `live` shows a "Source only" badge instead of the button.
const gh = 'https://github.com/Shiva-sai-teja29';
const links = (name, live = '') => ({ live, repo: `${gh}/${name}`, details: `${gh}/${name}/blob/main/README.md` });
export const projects = [
  { title: 'FinTrack', ...links('FinTrack', 'https://daily-finance-tracking.netlify.app/'), tags: ['Java','Spring Boot','Spring Security','JWT','Actuator','Docker','React','TypeScript','Netlify'],
    context: 'A full-stack personal finance management platform, live in production.',
    highlights: ['Layered Spring Boot backend with REST APIs','Stateless JWT with short-lived access and refresh tokens','Versioned, rollback-safe Docker releases (v1.2 to v1.4+)'],
    flow: ['React + TypeScript','REST API','Controller','Service','Repository','Database'],
    deep: ['Frontend and backend deploy independently through two CI/CD pipelines.','Scheduled jobs purge tokens.','Actuator exposes health and metrics endpoints.'] },
  { title: 'Kafka with Spring Boot', ...links('Kafka-Springboot'), tags: ['Apache Kafka','KRaft','Spring Boot','JPA'],
    context: 'Event-driven messaging, focused on delivery reliability.',
    highlights: ['Producer and consumer microservices','Dead-letter topics','Manual offset commits'],
    flow: ['Producer','Kafka topic','Consumer','JPA persistence'],
    deep: ['Runs on a local KRaft-mode cluster.','Manual offset commits control when a message counts as processed.','Dead-letter topics isolate failed messages.'] },
  { title: 'University Market Place', ...links('UniversityMarketPlace'), tags: ['Spring Boot','PostgreSQL','JWT','OAuth2','RBAC'],
    context: 'A marketplace backend needing sign-in and context-aware permissions.',
    highlights: ['Normalized multi-level PostgreSQL schema','Full REST API','Stateless JWT and Google OAuth2'],
    flow: ['Client','Google OAuth2 / JWT','RBAC check','REST API','PostgreSQL'],
    deep: ['Permissions are checked by context, not only by role name.'] },
  { title: 'Spring AI with Ollama', ...links('SpringAI'), tags: ['Spring AI','Ollama','RAG','Guardrails'],
    context: 'Experiments with running local LLMs inside Spring Boot services.',
    highlights: ['RAG and agentic workflows','Output guardrails','LLMOps exploration'],
    flow: ['Spring Boot service','Spring AI','Ollama model','Guardrails'],
    deep: ['An experimental project for exploring these patterns, not a production system.'] },
  { title: 'QR Code Generator', ...links('qr-code-generator'), tags: ['Jenkins','Docker Compose','Spring Boot','React','Vite'],
    context: 'An automated path from commit to running containers.',
    highlights: ['Automated build and test','Container deployment pipeline'],
    flow: ['Git','Jenkins build and test','Docker Compose deploy'],
    deep: ['Covers a Spring Boot backend and a React/Vite frontend.'] },
];
export const experience = [{
  company: 'Tata Consultancy Services (TCS)', role: 'Software Engineer (Java Full Stack & AI-Native Developer)',
  dates: 'Dec 2023 – Present', location: 'Chennai / Hyderabad, India', domain: 'Transportation and logistics, Fortune 500 client',
  stats: [['30%','lower query latency'],['30 min','cut from mean resolution time'],['50+','incidents and requests resolved'],['25','Datadog monitors, 4 apps']],
  points: [
    'Own enterprise features end to end: requirements, design specs, implementation, testing, release and support.',
    'Independent technical ownership since Apr 2025 of Spring Boot, logging and monitoring enhancements.',
    'Build REST APIs and microservices with Spring Security and Ping Identity access control, integrated with React and legacy systems.',
    'Tune Azure SQL models and queries, reducing execution latency by 30%.',
    'Debug production with Datadog and Splunk, cutting mean resolution time by 30 minutes; support 10+ business user groups, including DR testing.',
    'Built 4 Datadog dashboards and an organization-wide logging framework with monitoring SOPs.',
    'Automate quality and deployment with JUnit, Mockito, SonarQube, Jenkins and Docker; review all AI-generated code.',
  ],
}];
export const skills = [
  ['Backend and frameworks','md:col-span-2',['Spring Boot','Spring MVC','Spring Data JPA','Hibernate','Spring Security','Actuator','Microservices','REST APIs','OAuth 2.0','JWT','RBAC','Ping Identity']],
  ['Languages','',['Java','SQL','JavaScript']],
  ['Data and messaging','',['Apache Kafka','Azure SQL','PostgreSQL','MongoDB','Redis','Query optimization']],
  ['AI engineering','md:col-span-2',['Claude','Cursor AI','Microsoft Copilot','Spring AI','Ollama','RAG','Agentic workflows','Guardrails']],
  ['Cloud, DevOps and observability','md:col-span-2',['AWS','Azure Blob Storage','Docker','Docker Compose','Jenkins','Git','Maven','Gradle','Datadog','Splunk','DR testing']],
  ['Frontend and testing','',['React','JUnit','Mockito','SonarQube','Postman','SoapUI','Bruno']],
];
export const credentials = [
  'AWS Certified Solutions Architect – Associate (Nov 2024)',
  'Claude Certified Associate – Foundations (Nov 2026)',
  'Claude Certified Developer – Foundations (Dec 2026)',
  'Claude Certified Developer – Professional (Dec 2026)',
  'TCS Technical Excellence Award and On the Spot Award',
];
export const education = 'B.Tech, Electronics and Communication Engineering, TKR College of Engineering and Technology (2019–2023), CGPA 7.98';
