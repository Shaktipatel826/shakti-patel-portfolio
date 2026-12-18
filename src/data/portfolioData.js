import profilePhoto from '../assets/profile.webp';

export const IDENTITY = {
  name: 'Shakti Patel',
  shortName: 'SHAKTI PATEL',
  monogram: 'SP',
  title: 'Software Developer | Full Stack Developer',
  roleBadge: 'FULL STACK // PROBLEM SOLVER',
  location: 'Mirzapur, Uttar Pradesh, India',
  shortIntro:
    'BCA student at the University of Allahabad building full-stack web applications with React, Node.js, Express and MongoDB. Open to internship and entry-level software development roles.',
  aboutMe:
    "I'm a dedicated BCA (Web Development) student at the University of Allahabad with hands-on experience in full-stack web development. I design responsive user interfaces, scalable database models and RESTful APIs, and I enjoy turning real-world problems into working products. I'm looking for an IT internship or entry-level software development role where I can contribute to impactful projects. My strengths are analytical problem-solving, collaborative teamwork, effective communication and a strong willingness to learn new technologies.",
  languages: ['English', 'Hindi'],
  email: 'shaktipatel11032005@gmail.com',
  links: {
    github: 'https://github.com/Shaktipatel826',
    linkedin: 'https://www.linkedin.com/in/shakti-patel-4943732a7',
    leetcode: 'https://leetcode.com/u/Shaktipatel826',
  },
  resumePath: '/resume.pdf',
  hasResume: true,
  profilePhoto,
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Frontend',
    accent: 'cyan',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js'],
  },
  {
    id: 'backend',
    name: 'Backend',
    accent: 'blue',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'CRUD Operations'],
  },
  {
    id: 'languages',
    name: 'Programming Languages',
    accent: 'violet',
    skills: ['Python', 'Java', 'C++'],
  },
  {
    id: 'database',
    name: 'Database',
    accent: 'cyan',
    skills: ['MongoDB', 'Mongoose ODM', 'MySQL', 'SQL', 'DBMS'],
  },
  {
    id: 'tools',
    name: 'Tools & Office',
    accent: 'blue',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Excel (Basic & Advanced)',
      'MS Word',
      'MS PowerPoint',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    accent: 'violet',
    skills: [
      'Full-Stack Development',
      'Testing Process',
      'Documentation',
      'Record Management',
    ],
  },
  {
    id: 'data-ai',
    name: 'Data & AI',
    accent: 'cyan',
    skills: [
      'Pandas',
      'NumPy',
      'Data Analysis',
      'Machine Learning',
      'NLP',
      'Model Deployment',
      'Prompt Engineering',
      'ChatGPT',
      'Intro to Artificial Intelligence',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'bca',
    degree: 'B.C.A. (Web Development)',
    institution: 'University of Allahabad',
    period: 'Expected 2027',
    score: 'CGPA 8.3 / 10.0',
  },
  {
    id: 'class-xii',
    degree: 'Class XII',
    institution: 'Uttar Pradesh Board',
    period: '2023',
    score: '90.4%',
  },
  {
    id: 'class-x',
    degree: 'Class X',
    institution: 'Uttar Pradesh Board',
    period: '2021',
    score: '90.5%',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'ccc',
    title: 'CCC (Course on Computer Concepts), Grade B',
    issuer: 'NIELIT',
    type: 'Certification',
  },
  {
    id: 'college-topper',
    title: 'All-rounder, college topper, Top 10 in class',
    issuer: null,
    type: 'Academic Recognition',
  },
  {
    id: 'scholarship',
    title: 'Received scholarship',
    issuer: null,
    type: 'Scholarship',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_TECH_ICONS = [
  { id: 'react', label: 'React.js' },
  { id: 'node', label: 'Node.js' },
  { id: 'express', label: 'Express.js' },
  { id: 'mongodb', label: 'MongoDB' },
  { id: 'javascript', label: 'JavaScript' },
];

export const HERO_ORBIT_PLANETS = [
  {
    id: 'about',
    label: 'About',
    radius: 2.34,
    speed: 0.2,
    initialAngle: 0.25,
    tiltX: 0.36,
    tiltZ: -0.18,
    color: '#38BDF8',
    size: 0.11,
  },
  {
    id: 'skills',
    label: 'Skills',
    radius: 2.52,
    speed: -0.16,
    initialAngle: 1.95,
    tiltX: -0.28,
    tiltZ: 0.22,
    color: '#00E5FF',
    size: 0.125,
  },
  {
    id: 'projects',
    label: 'Projects',
    radius: 2.72,
    speed: 0.14,
    initialAngle: 0.95,
    tiltX: 0.4,
    tiltZ: 0.16,
    color: '#60A5FA',
    size: 0.135,
  },
  {
    id: 'contact',
    label: 'Contact',
    radius: 2.44,
    speed: -0.18,
    initialAngle: 5.55,
    tiltX: -0.34,
    tiltZ: -0.22,
    color: '#A78BFA',
    size: 0.11,
  },
];

export const SECTION_ACCENT_COLORS = {
  home: '#00E5FF',
  about: '#38BDF8',
  skills: '#22D3EE',
  projects: '#3B82F6',
  education: '#60A5FA',
  achievements: '#8B5CF6',
  contact: '#00E5FF',
};

