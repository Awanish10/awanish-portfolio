export interface ChapterMeta {
  id: string;
  label: string;
  shortLabel: string;
}

export interface ProofProject {
  title: string;
  url: string;
  displayUrl: string;
  note: string;
}

export const STORY_TITLE = 'From one query to thousands of candidates';

export const chapters: ChapterMeta[] = [
  { id: 'opening', label: 'Opening', shortLabel: '00' },
  { id: 'first-line', label: 'The First Line', shortLabel: '01' },
  { id: 'exam-day', label: 'Exam Day', shortLabel: '02' },
  { id: 'into-the-cloud', label: 'Into the Cloud', shortLabel: '03' },
  { id: 'proof', label: 'Proof', shortLabel: '04' },
  { id: 'ending', label: 'Next Chapter', shortLabel: 'End' },
];

export const narration = {
  opening: {
    line1:
      'Every exam has a moment when thousands of people click Start. I build what happens next.',
    line2: "I'm Awanish Mishra, a Node.js Full Stack Developer from Noida.",
  },
  chapter1: {
    number: 'Chapter 01',
    title: 'The First Line',
    period: 'May 2019 – Jun 2021',
    company: 'Persystent Software Solution',
    line1:
      'I started with web applications in JavaScript and MySQL: business logic, database design, and fixing things when production broke.',
  },
  chapter2: {
    number: 'Chapter 02',
    title: 'Exam Day',
    period: 'Jun 2021 – May 2026',
    company: 'ThinkExam',
    line1:
      'Then the scale changed. Online, offline and hybrid exams. 300,000+ candidates. APIs, AI proctoring, live monitoring and reports had to hold up.',
    line2:
      'Offline exams came back as Excel sheets. I imported and validated 300,000+ records and turned them into reports.',
  },
  chapter3: {
    number: 'Chapter 03',
    title: 'Into the Cloud',
    period: 'May 2026 – Present',
    company: 'Vensysco Technologies',
    line1:
      'Now I build serverless: Node.js on AWS Lambda, secure logins with Cognito, releases through GitHub Actions.',
  },
  chapter4: {
    number: 'Chapter 04',
    title: 'Proof',
  },
  ending: {
    line: 'The next chapter could be with your team.',
  },
};

export const recruiterSummary = [
  { label: 'Role', value: 'Node.js Full Stack Developer — Backend / Cloud' },
  { label: 'Experience', value: 'May 2019 – Present (7.5+ years)' },
  { label: 'Core Stack', value: 'TypeScript, JavaScript, Node.js, Express.js, React.js, SQL' },
  { label: 'Databases', value: 'PostgreSQL, MySQL, MongoDB' },
  {
    label: 'Auth & Security',
    value: 'Amazon Cognito, IAM, OIDC',
  },
  {
    label: 'AWS',
    value:
      'Lambda, EC2, ECS, S3, RDS, VPC, CloudFront, SES, SNS, EventBridge, CloudWatch, CloudTrail',
  },
  {
    label: 'DevOps',
    value: 'GitHub Actions (CI/CD), Jenkins, CloudFormation, Pulumi, Serverless Framework, AWS CLI, Git, Linux',
  },
];

export const certifications = [
  {
    title: 'Oracle Cloud Infrastructure Certified Architect Professional',
    level: 'Professional',
    issued: 'Nov 2026',
    validUntil: 'Nov 2028',
    credentialId: '332830890OCICAP2026OPN',
    url: '/certificates/oci-architect-professional.jpg',
  },
  {
    title: 'Oracle Cloud Infrastructure Certified Architect Associate',
    level: 'Associate',
    issued: 'Sep 2026',
    validUntil: 'Sep 2028',
    credentialId: '332830890OCI26CAA',
    url: '/certificates/oci-architect-associate.jpg',
  },
];

export const education = {
  degree: 'Master of Computer Applications (MCA)',
  institution: 'Subharti University',
  year: '2020',
};

export const proofProjects: ProofProject[] = [
  {
    title: 'JSSC Jharkhand – JTGLCCE 2026',
    url: 'https://jtglcce-2026.panjikaran.in',
    displayUrl: 'jtglcce-2026.panjikaran.in',
    note: 'Examination portal',
  },
  {
    title: 'CleanShaven (UK)',
    url: 'https://cleanshaven.co.uk',
    displayUrl: 'cleanshaven.co.uk',
    note: 'Web application',
  },
  {
    title: 'Molar Clean',
    url: 'https://molarclean.com',
    displayUrl: 'molarclean.com',
    note: 'Web application',
  },
  {
    title: 'CCT Tapes Tools',
    url: 'https://ccttapes.com/calculator-tools',
    displayUrl: 'ccttapes.com/calculator-tools',
    note: 'Calculator tools',
  },
];

export const links = {
  email: 'awanishkumarmishra8@gmail.com',
  github: 'https://github.com/Awanish10',
  githubLabel: 'github.com/Awanish10',
  linkedin: 'https://www.linkedin.com/in/awanish-mishra-919885189/',
  avatar: '/profile.jpg',
  resume: '/resume.pdf',
  phone: '+91-87263-85848',
  phoneHref: 'tel:+918726385848',
  whatsapp: 'https://wa.me/918176858812',
  whatsappLabel: '+91-81768-58812',
  youtube: 'https://www.youtube.com/@awanishmishra2738',
  playlists: [
    {
      label: 'Git & GitHub Complete Tutorial',
      url: 'https://www.youtube.com/playlist?list=PLc8jMaVma810',
    },
    {
      label: 'Linux & Bash Scripting (Hindi)',
      url: 'https://www.youtube.com/playlist?list=PLYbxfKCuQbnI',
    },
  ],
};

export interface CompanyEntry {
  name: string;
  role: string;
  period: string;
  location: string;
  logo: string;
  logoAlt: string;
  url?: string;
  current?: boolean;
}

export const companies: CompanyEntry[] = [
  {
    name: 'Vensysco Technologies',
    role: 'Node.js Full Stack Developer',
    period: 'May 2026 – Present',
    location: 'India',
    logo: '/logos/vensysco-white.webp',
    logoAlt: 'Vensysco Technologies logo',
    url: 'https://www.vensysco.com',
    current: true,
  },
  {
    name: 'ThinkExam – Ginger Webs Pvt. Ltd.',
    role: 'Software Engineer (Full Stack)',
    period: 'Jun 2021 – May 2026',
    location: 'Noida, India',
    logo: '/logos/thinkexam-logo.svg',
    logoAlt: 'ThinkExam logo',
    url: 'https://www.thinkexam.com',
  },
  {
    name: 'Persystent Software Solution',
    role: 'Software Engineer',
    period: 'May 2019 – Jun 2021',
    location: 'Noida, India',
    logo: '/logos/persystent.svg',
    logoAlt: 'Persystent Software Solution badge',
  },
];

export interface ClientGroup {
  name: string;
  subtitle: string;
  logo: string;
  logoAlt: string;
  logoOnLight?: boolean;
  url: string;
  programs: { label: string; code: string; detail?: string }[];
}

export const thinkExamClients: ClientGroup[] = [
  {
    name: 'ALLEN (Kota)',
    subtitle: 'Digital & Assessment Programs',
    logo: '/logos/allen.svg',
    logoAlt: 'ALLEN official logo',
    url: 'https://allen.in',
    programs: [
      { label: 'CSAT', code: 'CS', detail: 'Assessment Test' },
      { label: 'DSAT', code: 'DS', detail: 'Student Assessment' },
      { label: 'ALLEN Plus', code: 'A+', detail: 'Digital Platform' },
    ],
  },
  {
    name: 'MADE EASY',
    subtitle: 'Scholarship & Online Test Series',
    logo: '/logos/madeeasy.png',
    logoAlt: 'MADE EASY official logo',
    logoOnLight: true,
    url: 'https://www.madeeasy.in',
    programs: [
      { label: 'NST', code: 'NT', detail: 'National Scholarship Test' },
      { label: 'Online MADE EASY', code: 'OM', detail: 'Online Portal' },
      { label: 'MADE EASY Challenge', code: 'MC', detail: 'Test Challenge' },
    ],
  },
];

export const additionalThinkExamClients = [
  { name: 'NLET', code: 'NL' },
];
