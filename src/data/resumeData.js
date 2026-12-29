export const profile = {
  name: 'Shiva Sai Teja Paripelli', mono: 'SP', photo: 'profile.jpg', location: 'Hyderabad, Telangana, India',
  headline: 'Building Scalable Enterprise Applications | Java & Spring Boot Developer | Full Stack Engineering | Cloud & AI Enthusiast',
  summary: 'I am a Software Developer with 3+ years of experience at Tata Consultancy Services (TCS), specializing in Java, Spring Boot, REST APIs, and full-stack development. Experienced in building and maintaining enterprise applications using React, Angular, Sencha Ext JS, and IBM DB2. Contributed to delivering business enhancements, Java 8-to-17 modernization, Ping Identity-based access control, and Datadog monitoring. Skilled in production troubleshooting, root cause analysis, Jenkins, GitHub, and CI/CD workflows. Passionate about building scalable applications, solving real-world engineering problems, and exploring Generative AI, Spring AI, and modern software development practices.',
  availability: 'Open to Java Backend / Java Full-Stack / AI Engineering roles',
  email: 'shivaparipelli29@gmail.com',
  mobile: '+91 7997106529',
  github: 'https://github.com/Shiva-sai-teja29',
  linkedin: 'https://linkedin.com/in/paripelli-shiva-sai-teja-346668250',
};
export const stack = {
  backend: ['Java', 'Spring Boot', 'RESTful APIs','Spring Data JPA','Spring AI', 'Spring Security'],
  messaging: ['Apache Kafka', 'IBM MQ'],
  data: ['Azure SQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  ops: ['AWS', 'Docker', 'Jenkins', 'Datadog', 'Splunk', 'Grok build', 'Claude AI'],
};
// Empty `live` shows a "Source only" badge instead of the button.
const gh = 'https://github.com/Shiva-sai-teja29';
const links = (name, live = '') => ({ live, repo: `${gh}/${name}`, details: `${gh}/${name}/blob/main/README.md` });
export const projects = [
  { title: 'FinTrack', ...links('FinTrack', 'https://daily-finance-tracking.netlify.app/'), tags: ['Java','Spring Boot','Spring Security','JWT','Actuator','Docker','React','JavaScript','Hibernate'],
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
  company: 'Tata Consultancy Services (TCS)', role: 'Systems Engineer',
  dates: 'Dec 2023 – Present', location: 'Chennai / Hyderabad, India', domain: 'Transportation and logistics, Fortune 500 client',
  stats: [['30%','lower query latency'],['30 min','cut from mean resolution time'],['50+','incidents and requests resolved'],['25','Datadog monitors, 4 apps']],
  points: [
    'Developed and enhanced RESTful APIs using Java and Spring Boot, delivering business requirements and application improvements.',
    'Worked on frontend development using React, Angular, and Sencha Ext JS, supporting full-stack application development.',
    'Designed and implemented database changes and queries using IBM DB2, supporting application functionality and business requirements.',
    'Delivered 8–10 end-user enhancements and user stories by collaborating with business stakeholders, understanding requirements, and implementing solutions.',
    'Contributed to application modernization by upgrading Java applications from Java 8 to Java 17.',
    'Implemented role-based access control using Ping Identity (PingID) across enterprise applications.',
    'Integrated application logging with Datadog, creating monitoring dashboards, configuring alerts, and supporting production observability.',
    'Performed production support, troubleshooting, root cause analysis, and defect resolution to ensure application stability.',
    'Worked with Jenkins and GitHub for version control, collaborative development, code reviews, and CI/CD deployment workflows.',
    'Collaborated with cross-functional teams, participated in requirement discussions, and leveraged AI-powered development tools to improve development productivity.',
  ],
}];
export const skills = [
  ['Backend and frameworks','md:col-span-2',['Spring Boot','Spring MVC','Spring Data JPA','Hibernate','Spring Security','Actuator','Microservices','REST APIs','OAuth 2.0','JWT','RBAC']],
  ['Languages','',['Java','SQL','JavaScript']],
  ['Data and messaging','',['Apache Kafka','Azure SQL','PostgreSQL','MongoDB','Redis','Query optimization']],
  ['AI engineering','md:col-span-2',['Claude','Cursor AI','Microsoft Copilot','Spring AI','Ollama','RAG','Agentic workflows','Guardrails']],
  ['Cloud, DevOps and observability','md:col-span-2',['AWS','Azure SQL','Docker','Docker Compose','Jenkins','Git','Maven','Gradle','Datadog','Splunk','DR testing']],
  ['Frontend and testing','',['React','JUnit','Mockito','SonarQube','Postman','SoapUI','Bruno']],
];
export const credentials = [
  'AWS Certified Solutions Architect – Associate (Nov 2024)',
  'Claude Certified Associate – Foundations (Nov 2026)',
  'Claude Certified Developer – Foundations (Dec 2026)',
  'Claude Certified Developer – Professional (Dec 2026)',
  'TCS Technical Excellence Award (Feb 2026)',
  'TCS On the Spot Award (June 2026)',
];
export const education = [
'Bachelor of Technology',
'Electronics and Communication Engineering',
'TKR College of Engineering and Technology (2019–2023)',
'CGPA 7.98',
];
