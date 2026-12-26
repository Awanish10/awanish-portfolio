export const profile = {
  name: 'Awanish Mishra',
  initials: 'AM',
  title: 'Node.js Full Stack Developer',
  specialty: 'Backend & Cloud Architecture',
  location: 'Noida, India',
  email: 'awanishkumarmishra8@gmail.com',
  phoneDisplay: '+91-87263-85848',
  phoneHref: '+918726385848',
  whatsappDisplay: '+91-81768-58812',
  whatsappHref: 'https://wa.me/918176858812',
  github: 'https://github.com/Awanish10',
  githubHandle: 'github.com/Awanish10',
  youtube: 'https://www.youtube.com/@awanishmishra2738',
  youtubeHandle: '@awanishmishra2738',
  resumePath: '/Awanish_Mishra_Resume.pdf',
  summary:
    'Node.js Full Stack Developer with 7.5+ years of software engineering experience. Builds secure, reliable web applications and APIs for high-traffic use, including an online exam platform supporting 300,000+ candidates. Core skills: Node.js, TypeScript, MySQL, MongoDB and AWS. Oracle Cloud Certified Architect Professional.',
  dossier: [
    { label: 'Experience', value: '7.5+ Years (May 2019 – Present)' },
    { label: 'Current Company', value: 'Vensysco Technologies' },
    { label: 'Peak Scale', value: '300,000+ Exam Candidates' },
    { label: 'Cloud Expertise', value: 'AWS (15 Services) · OCI' },
    { label: 'Certification', value: 'OCI Architect Professional' },
    { label: 'Location', value: 'Noida, India' },
  ],
  metrics: [
    {
      value: '7.5+',
      unit: 'Years',
      detail: 'Production full-stack & backend engineering across SaaS and enterprise portals.',
    },
    {
      value: '300K+',
      unit: 'Candidates',
      detail: 'High-concurrency online, offline & hybrid exam records processed and validated.',
    },
    {
      value: '15',
      unit: 'AWS Services',
      detail: 'Serverless compute, storage, security, messaging, networking & observability.',
    },
    {
      value: '2×',
      unit: 'OCI Certified',
      detail: 'Oracle Cloud Infrastructure Architect Professional & Associate credentials.',
    },
  ],
};

export const experiences = [
  {
    role: 'Node.js Full Stack Developer',
    company: 'Vensysco Technologies',
    location: 'India',
    period: 'May 2026 – Present',
    duration: '7 months',
    current: true,
    bullets: [
      {
        lead: 'Examination Systems & Reporting',
        text: 'Building online examination features and large-volume data reports.',
      },
      {
        lead: 'Serverless Backend Architecture',
        text: 'Developing serverless backend services using Node.js, AWS Lambda, and Serverless Framework.',
      },
      {
        lead: 'Identity & Access Control',
        text: 'Implementing secure user login and access control with Amazon Cognito, IAM, and OIDC.',
      },
      {
        lead: 'Release & IaC Automation',
        text: 'Automating software releases via GitHub Actions CI/CD and managing infrastructure with Pulumi and AWS CLI.',
      },
      {
        lead: 'Messaging & Scheduling',
        text: 'Building automated emails, notifications, and scheduled tasks using SES, SNS, and EventBridge.',
      },
      {
        lead: 'Storage & Observability',
        text: 'Managing files and databases (S3, RDS) and tracking system health and activity (CloudWatch, CloudTrail).',
      },
    ],
    stack: [
      'Node.js',
      'AWS Lambda',
      'Serverless Framework',
      'Cognito',
      'IAM',
      'OIDC',
      'Pulumi',
      'GitHub Actions',
      'S3',
      'RDS',
      'SES',
      'SNS',
      'EventBridge',
      'CloudWatch',
      'CloudTrail',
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
    bullets: [
      {
        lead: 'Platform Scale',
        text: 'Developed and scaled an AI-enabled examination platform for online, offline, and hybrid exams, serving 300,000+ candidates, with clients including ALLEN (Kota) and MADE EASY.',
      },
      {
        lead: 'Bulk Data Pipelines',
        text: 'Managed server-based online exams; imported and validated 300,000+ offline exam records from Excel for reporting.',
      },
      {
        lead: 'High-Concurrency Backend',
        text: 'Designed secure backend systems using Node.js and MySQL to handle high-concurrency traffic during peak exam sessions.',
      },
      {
        lead: 'RESTful API Engineering',
        text: 'Built and maintained RESTful APIs for exam management, candidate workflows, results processing, and analytics dashboards.',
      },
      {
        lead: 'AI Proctoring & Real-Time Modules',
        text: 'Implemented core modules for AI proctoring, live monitoring, automated evaluation, and real-time reporting on large volumes of exam data.',
      },
      {
        lead: 'Database & Stability Tuning',
        text: 'Optimized backend logic and database queries to keep live exams stable.',
      },
      {
        lead: 'AI-Assisted Engineering',
        text: 'Used ChatGPT and GitHub Copilot to improve code quality and speed up delivery.',
      },
    ],
    stack: ['Node.js', 'MySQL', 'REST APIs', 'JavaScript', 'AI Proctoring', 'Excel Validation'],
  },
  {
    role: 'Software Engineer',
    company: 'Persystent Software Solution',
    location: 'Noida, India',
    period: 'May 2019 – Jun 2021',
    duration: '2 yrs 1 mo',
    current: false,
    bullets: [
      {
        lead: 'Web Application Delivery',
        text: 'Developed and maintained web applications using JavaScript and MySQL.',
      },
      {
        lead: 'Backend & Schema Design',
        text: 'Worked on backend business logic, schema design, and frontend integrations.',
      },
      {
        lead: 'Production Operations',
        text: 'Handled production issues, bug fixes, and deployment support.',
      },
    ],
    stack: ['JavaScript', 'MySQL', 'Schema Design', 'Frontend Integration'],
  },
];

export const projects = [
  {
    index: '01',
    title: 'JSSC Jharkhand – JTGLCCE 2026 Portal',
    type: 'Government Examination Portal',
    url: 'https://jtglcce-2026.panjikaran.in',
    displayUrl: 'jtglcce-2026.panjikaran.in',
    scope: 'State-level recruitment examination registration and candidate workflow portal engineered for reliability under heavy concurrent access.',
    highlights: ['High Traffic', 'Exam Workflows', 'Production'],
  },
  {
    index: '02',
    title: 'ThinkExam Platform',
    type: 'Enterprise SaaS · Core Engineering',
    url: 'https://www.thinkexam.com',
    displayUrl: 'thinkexam.com',
    scope: 'AI-enabled online, offline, and hybrid examination platform serving 300,000+ candidates for premier institutions including ALLEN (Kota) and MADE EASY.',
    highlights: ['300,000+ Candidates', 'AI Proctoring', 'Node.js & MySQL'],
  },
  {
    index: '03',
    title: 'CleanShaven (UK)',
    type: 'International Web Platform',
    url: 'https://cleanshaven.co.uk',
    displayUrl: 'cleanshaven.co.uk',
    scope: 'Production web platform delivered for a UK-based brand, focusing on dependable backend integration and fast responsive delivery.',
    highlights: ['UK Client', 'Full Stack', 'Live'],
  },
  {
    index: '04',
    title: 'Molar Clean',
    type: 'Commercial Web Application',
    url: 'https://molarclean.com',
    displayUrl: 'molarclean.com',
    scope: 'Customer-facing business web platform built for clear navigation, cross-device compatibility, and steady production uptime.',
    highlights: ['Commercial', 'Responsive', 'Live'],
  },
  {
    index: '05',
    title: 'CCT Tapes Tools',
    type: 'Web Utility & Calculator Suite',
    url: 'https://ccttapes.com/calculator-tools',
    displayUrl: 'ccttapes.com/calculator-tools',
    scope: 'Interactive web calculator tools enabling technical specification estimates quickly and accurately directly in the browser.',
    highlights: ['Calculator Engine', 'Utility', 'Live'],
  },
];

export const architectureLayers = [
  {
    step: '01',
    layer: 'Edge & Network',
    services: ['CloudFront', 'VPC'],
    note: 'Low-latency global delivery and isolated network architecture.',
  },
  {
    step: '02',
    layer: 'Auth & Security',
    services: ['Cognito', 'IAM', 'OIDC'],
    note: 'Least-privilege access control and federated authentication.',
  },
  {
    step: '03',
    layer: 'Compute & APIs',
    services: ['Lambda', 'ECS', 'EC2', 'Node.js'],
    note: 'Serverless and containerized REST APIs built for peak concurrency.',
  },
  {
    step: '04',
    layer: 'Data & Storage',
    services: ['RDS', 'PostgreSQL', 'MySQL', 'MongoDB', 'S3'],
    note: 'Schema integrity, query optimization, and scalable object storage.',
  },
  {
    step: '05',
    layer: 'Events & Observability',
    services: ['EventBridge', 'SES', 'SNS', 'CloudWatch', 'CloudTrail'],
    note: 'Scheduled workflows, notifications, audit trails, and live monitoring.',
  },
];

export const skillMatrix = [
  {
    group: 'Languages',
    items: 'TypeScript · JavaScript · SQL',
  },
  {
    group: 'Frameworks & Runtime',
    items: 'Node.js · Express.js · React.js · AngularJS (basic)',
  },
  {
    group: 'Databases',
    items: 'PostgreSQL · MySQL · MongoDB',
  },
  {
    group: 'AWS Cloud (15 Services)',
    items:
      'Lambda · EC2 · ECS · S3 · RDS · VPC · CloudFront · SES · SNS · EventBridge (incl. Scheduler) · IAM · Cognito · OIDC · CloudWatch · CloudTrail',
  },
  {
    group: 'DevOps & IaC',
    items:
      'GitHub Actions (CI/CD) · Jenkins · CloudFormation · Pulumi · Serverless Framework · AWS CLI · Git · Linux · Jira',
  },
  {
    group: 'AI Engineering Tools',
    items: 'ChatGPT · Claude AI · GitHub Copilot · Google Antigravity · OpenCode · OpenRouter',
  },
];

export const certifications = [
  {
    title: 'Oracle Cloud Infrastructure Certified Architect Professional',
    issuer: 'Oracle',
    level: 'Professional',
  },
  {
    title: 'Oracle Cloud Infrastructure Certified Architect Associate',
    issuer: 'Oracle',
    level: 'Associate',
  },
];

export const education = {
  degree: 'Master of Computer Applications (MCA)',
  university: 'Subharti University',
  year: '2020',
};

export const youtubePlaylists = [
  {
    index: '01',
    title: 'Git & GitHub Complete Tutorial',
    subtitle: 'Beginner to Advanced · Version Control & Collaboration',
    topic: 'Git / GitHub',
    language: 'Hindi',
    url: 'https://www.youtube.com/playlist?list=PLc8jMaVma810',
    description:
      'End-to-end engineering walkthrough covering version control fundamentals, branching strategies, pull requests, and team collaboration workflows.',
  },
  {
    index: '02',
    title: 'Linux & Bash Scripting for Developers',
    subtitle: 'Practical Shell Automation · Hindi Tutorials',
    topic: 'Linux / Bash',
    language: 'Hindi',
    url: 'https://www.youtube.com/playlist?list=PLYbxfKCuQbnI',
    description:
      'Hands-on Linux command line and Bash scripting series focused on day-to-day developer productivity, scripting logic, and automation.',
  },
];
