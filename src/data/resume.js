export const profile = {
  name: 'Awanish Mishra',
  initials: 'AM',
  title: 'Node.js Full Stack Developer',
  subtitle: 'Backend & Cloud Architecture',
  location: 'Noida, India',
  email: 'awanishkumarmishra8@gmail.com',
  phoneDisplay: '+91-87263-85848',
  phoneHref: '+918726385848',
  whatsappDisplay: '+91-81768-58812',
  whatsappHref: 'https://wa.me/918176858812',
  github: 'https://github.com/Awanish10',
  githubHandle: 'github.com/Awanish10',
  resumePath: '/Awanish_Mishra_Resume.pdf',
  summary:
    'Node.js Full Stack Developer with 7.5+ years of software engineering experience. Builds secure, reliable web applications and APIs for high-traffic use, including an online exam platform supporting 300,000+ candidates. Core skills: Node.js, TypeScript, MySQL, MongoDB and AWS. Oracle Cloud Certified Architect Professional.',
  highlights: [
    { value: '7.5+', label: 'Years Experience' },
    { value: '300K+', label: 'Candidates Served' },
    { value: '15+', label: 'AWS Services' },
    { value: '2×', label: 'OCI Certified' },
  ],
};

export const capabilities = [
  {
    id: 'backend',
    title: 'High-Concurrency Backend & APIs',
    description:
      'Architecting secure RESTful APIs, exam engines, and real-time data workflows with Node.js, Express.js, and TypeScript built to stay stable during peak traffic.',
    metrics: ['300K+ exam records', 'Low-latency APIs', 'Role-based security'],
  },
  {
    id: 'cloud',
    title: 'AWS Serverless & Cloud',
    description:
      'Building event-driven, cost-efficient cloud platforms across Lambda, ECS, EC2, S3, RDS, CloudFront, SES, SNS, EventBridge, IAM, Cognito, and OIDC.',
    metrics: ['15 AWS services', 'Serverless Framework', 'CloudWatch & CloudTrail'],
  },
  {
    id: 'database',
    title: 'Data Modeling & Scale',
    description:
      'Designing normalized schemas, optimizing slow queries, and processing large-volume Excel imports and analytics across PostgreSQL, MySQL, and MongoDB.',
    metrics: ['PostgreSQL · MySQL', 'MongoDB', 'Query tuning'],
  },
  {
    id: 'devops',
    title: 'CI/CD, IaC & AI-Assisted Delivery',
    description:
      'Automating deployments with GitHub Actions, Jenkins, Pulumi, and CloudFormation while accelerating delivery quality with modern AI engineering tools.',
    metrics: ['GitHub Actions · Pulumi', 'CloudFormation', 'AI dev workflows'],
  },
];

export const skillCategories = [
  {
    id: 'languages-frameworks',
    label: 'Languages & Frameworks',
    shortLabel: 'Core Stack',
    accent: 'emerald',
    items: [
      'TypeScript',
      'JavaScript',
      'SQL',
      'Node.js',
      'Express.js',
      'React.js',
      'AngularJS (basic)',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'Databases',
    accent: 'cyan',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'aws',
    label: 'AWS Cloud',
    shortLabel: 'AWS',
    accent: 'amber',
    items: [
      'Lambda',
      'EC2',
      'ECS',
      'S3',
      'RDS',
      'VPC',
      'CloudFront',
      'SES',
      'SNS',
      'EventBridge (incl. Scheduler)',
      'IAM',
      'Cognito',
      'OIDC',
      'CloudWatch',
      'CloudTrail',
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & IaC',
    shortLabel: 'DevOps',
    accent: 'sky',
    items: [
      'GitHub Actions (CI/CD)',
      'Jenkins',
      'CloudFormation',
      'Pulumi',
      'Serverless Framework',
      'AWS CLI',
      'Git',
      'Linux',
      'Jira',
    ],
  },
  {
    id: 'ai-tools',
    label: 'AI Tools',
    shortLabel: 'AI Tools',
    accent: 'teal',
    items: [
      'ChatGPT',
      'Claude AI',
      'GitHub Copilot',
      'Google Antigravity',
      'OpenCode',
      'OpenRouter',
    ],
  },
];

export const experiences = [
  {
    role: 'Node.js Full Stack Developer',
    company: 'Vensysco Technologies',
    location: 'India',
    period: 'May 2026 – Present',
    duration: '7 months',
    current: true,
    tags: ['Node.js', 'AWS Lambda', 'Serverless Framework', 'Cognito', 'Pulumi', 'GitHub Actions'],
    bullets: [
      'Building online examination features and large-volume data reports.',
      'Developing serverless backend services (Node.js, AWS Lambda, Serverless Framework).',
      'Implementing secure user login and access control (Amazon Cognito, IAM, OIDC).',
      'Automating software releases (GitHub Actions CI/CD) and working with Pulumi and AWS CLI.',
      'Building automated emails, notifications and scheduled tasks (SES, SNS, EventBridge).',
      'Managing files and databases (S3, RDS) and tracking system health and activity (CloudWatch, CloudTrail).',
    ],
  },
  {
    role: 'Software Engineer (Full Stack)',
    company: 'ThinkExam – Ginger Webs Pvt. Ltd.',
    companyUrl: 'https://www.thinkexam.com',
    companyLabel: 'thinkexam.com',
    location: 'Noida, India',
    period: 'Jun 2021 – May 2026',
    duration: '4 yrs 11 mos',
    current: false,
    clients: ['ALLEN (Kota)', 'MADE EASY'],
    tags: ['Node.js', 'MySQL', 'REST APIs', 'AI Proctoring', 'High Concurrency'],
    bullets: [
      'Developed and scaled an AI-enabled examination platform for online, offline and hybrid exams, serving 300,000+ candidates, with clients including ALLEN (Kota) and MADE EASY.',
      'Managed server-based online exams; imported and validated 300,000+ offline exam records from Excel for reporting.',
      'Designed secure backend systems using Node.js and MySQL to handle high-concurrency traffic during peak exam sessions.',
      'Built and maintained RESTful APIs for exam management, candidate workflows, results processing and analytics dashboards.',
      'Implemented core modules for AI proctoring, live monitoring, automated evaluation and real-time reporting on large volumes of exam data.',
      'Optimized backend logic and database queries to keep live exams stable.',
      'Used ChatGPT and GitHub Copilot to improve code quality and speed up delivery.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Persystent Software Solution',
    location: 'Noida, India',
    period: 'May 2019 – Jun 2021',
    duration: '2 yrs 1 mo',
    current: false,
    tags: ['JavaScript', 'MySQL', 'Backend Logic', 'Production Support'],
    bullets: [
      'Developed and maintained web applications using JavaScript and MySQL.',
      'Worked on backend business logic, schema design and frontend integrations.',
      'Handled production issues, bug fixes and deployment support.',
    ],
  },
];

export const projects = [
  {
    title: 'JSSC Jharkhand – JTGLCCE 2026 Portal',
    category: 'Gov Exam Portal',
    url: 'https://jtglcce-2026.panjikaran.in',
    displayUrl: 'jtglcce-2026.panjikaran.in',
    description:
      'High-reliability examination registration and candidate portal supporting Jharkhand state recruitment workflows at scale.',
    highlights: ['Exam Portal', 'High Traffic', 'Secure Workflows'],
    gradient: 'from-neutral-100 via-neutral-200/70 to-white dark:from-neutral-900 dark:via-neutral-800/80 dark:to-neutral-950',
    accentBorder: 'group-hover:border-black dark:group-hover:border-white',
    code: 'PORTAL-01',
    featured: true,
  },
  {
    title: 'ThinkExam Platform',
    category: 'Enterprise SaaS · Core Work',
    url: 'https://www.thinkexam.com',
    displayUrl: 'thinkexam.com',
    description:
      'AI-enabled online, offline, and hybrid assessment platform serving 300,000+ candidates for premier institutions like ALLEN (Kota) and MADE EASY.',
    highlights: ['300K+ Candidates', 'AI Proctoring', 'Live Analytics'],
    gradient: 'from-neutral-900 via-neutral-800 to-black dark:from-neutral-100 dark:via-neutral-200 dark:to-white',
    accentBorder: 'group-hover:border-black dark:group-hover:border-white',
    darkHeader: true,
    code: 'PLATFORM-02',
    featured: true,
  },
  {
    title: 'CleanShaven (UK)',
    category: 'International Web App',
    url: 'https://cleanshaven.co.uk',
    displayUrl: 'cleanshaven.co.uk',
    description:
      'Production web platform built for a UK-based brand with clean user journeys, fast loading, and reliable backend integration.',
    highlights: ['UK Client', 'Production Web', 'Full Stack'],
    gradient: 'from-neutral-200/80 via-neutral-100 to-white dark:from-neutral-900 dark:via-neutral-900/70 dark:to-neutral-800',
    accentBorder: 'group-hover:border-black dark:group-hover:border-white',
    code: 'WEB-03',
    featured: false,
  },
  {
    title: 'Molar Clean',
    category: 'Commercial Web Platform',
    url: 'https://molarclean.com',
    displayUrl: 'molarclean.com',
    description:
      'Business web application engineered for smooth customer experience, responsive layout, and dependable production uptime.',
    highlights: ['Responsive UI', 'Production Ready', 'Performance'],
    gradient: 'from-white via-neutral-100 to-neutral-200/80 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800',
    accentBorder: 'group-hover:border-black dark:group-hover:border-white',
    code: 'WEB-04',
    featured: false,
  },
  {
    title: 'CCT Tapes Tools',
    category: 'Interactive Calculator Tools',
    url: 'https://ccttapes.com/calculator-tools',
    displayUrl: 'ccttapes.com/calculator-tools',
    description:
      'Specialized web calculator tools helping industrial buyers and engineers compute tape specifications quickly and accurately.',
    highlights: ['Calculator Engine', 'Utility Tools', 'Client App'],
    gradient: 'from-neutral-100 via-white to-neutral-200/90 dark:from-neutral-800 dark:via-neutral-900 dark:to-neutral-950',
    accentBorder: 'group-hover:border-black dark:group-hover:border-white',
    code: 'TOOL-05',
    featured: false,
  },
];

export const certifications = [
  {
    title: 'Oracle Cloud Infrastructure Certified Architect Professional',
    issuer: 'Oracle Cloud Infrastructure (OCI)',
    level: 'Professional',
    badge: 'OCI-PRO',
    highlight: true,
  },
  {
    title: 'Oracle Cloud Infrastructure Certified Architect Associate',
    issuer: 'Oracle Cloud Infrastructure (OCI)',
    level: 'Associate',
    badge: 'OCI-ASSOC',
    highlight: false,
  },
];

export const education = {
  degree: 'Master of Computer Applications (MCA)',
  university: 'Subharti University',
  year: '2020',
};

export const terminalTabs = [
  {
    id: 'whoami',
    cmd: 'whoami',
    label: 'whoami',
    output: [
      { key: 'name', value: '"Awanish Mishra"' },
      { key: 'role', value: '"Node.js Full Stack — Backend / Cloud"' },
      { key: 'location', value: '"Noida, India"' },
      { key: 'experience', value: '"7.5+ years"' },
      { key: 'scale', value: '"300,000+ exam candidates served"' },
      { key: 'status', value: '"Building resilient cloud systems"' },
    ],
  },
  {
    id: 'stack',
    cmd: 'cat stack.json',
    label: 'stack.json',
    output: [
      { key: 'languages', value: '["TypeScript", "JavaScript", "SQL"]' },
      { key: 'backend', value: '["Node.js", "Express.js", "REST APIs"]' },
      { key: 'frontend', value: '["React.js", "AngularJS (basic)"]' },
      { key: 'databases', value: '["PostgreSQL", "MySQL", "MongoDB"]' },
      { key: 'iac_cicd', value: '["GitHub Actions", "Pulumi", "Serverless"]' },
    ],
  },
  {
    id: 'aws',
    cmd: 'aws services --list',
    label: 'aws.cli',
    output: [
      { key: 'compute', value: '["Lambda", "EC2", "ECS"]' },
      { key: 'storage_db', value: '["S3", "RDS"]' },
      { key: 'network_cdn', value: '["VPC", "CloudFront"]' },
      { key: 'messaging', value: '["SES", "SNS", "EventBridge Scheduler"]' },
      { key: 'security', value: '["IAM", "Cognito", "OIDC"]' },
      { key: 'observability', value: '["CloudWatch", "CloudTrail"]' },
    ],
  },
  {
    id: 'certs',
    cmd: 'oci certs --verified',
    label: 'certs',
    output: [
      { key: 'professional', value: '"OCI Certified Architect Professional"' },
      { key: 'associate', value: '"OCI Certified Architect Associate"' },
      { key: 'education', value: '"MCA — Subharti University (2020)"' },
      { key: 'github', value: '"github.com/Awanish10"' },
    ],
  },
];
