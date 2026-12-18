// Add future projects by appending an entry to this array.
// Fields: id, title, period, description, techStack[], screenshot, liveUrl, githubUrl, extraLinks[{label,url}], details[], role, whatILearned

import dishasetuScreenshot from '../assets/screenshots/dishasetu.webp';
import directKishanScreenshot from '../assets/screenshots/direct-kishan.webp';
import exambattleScreenshot from '../assets/screenshots/exambattle.webp';

export const PROJECTS = [
  {
    id: 'dishasetu',
    title: 'DishaSetu: Student Opportunity & Government Scheme Finder',
    period: 'August 2026 - November 2026',
    description:
      'A web portal that helps students discover scholarships, internships and government schemes through category-based filtering.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    screenshot: dishasetuScreenshot,
    liveUrl: 'https://dishasetu.onrender.com/index.html',
    githubUrl: 'https://github.com/Shaktipatel826/DishaSetu',
    extraLinks: [],
    details: [
      'Engineered a web portal for discovering scholarships, internships and government schemes with optimized category-based filtering.',
      'Built the backend with Node.js and Express.js, with efficient API endpoints serving complex scheme data from MongoDB.',
      'Built a fully responsive UI with HTML5, CSS3 and JavaScript.',
    ],
    role: 'Solo Full-Stack Developer',
    whatILearned:
      'Independently architected an end-to-end portal connecting a Vanilla JavaScript frontend with a Node.js and Express.js REST API, modeled multi-collection MongoDB schemas via Mongoose ODM, implemented JWT httpOnly cookie authentication with bcryptjs password hashing and role-based access control, handled proof document uploads with multer, and deployed on Render.',
  },
  {
    id: 'direct-kishan',
    title: 'Direct Kishan: Agricultural Marketplace & Portal',
    period: 'May 2025 - December 2025',
    description:
      'A full-stack marketplace connecting local farmers, buyers and agricultural resources to streamline produce trading, with cart and checkout flow.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Responsive (mobile-first) design'],
    screenshot: directKishanScreenshot,
    liveUrl: 'https://kishan-4lm8.onrender.com',
    githubUrl: 'https://github.com/Shaktipatel826/Kishan',
    extraLinks: [
      { label: 'Cart page', url: 'https://kishan-4lm8.onrender.com/cart.html' },
      { label: 'Checkout page (demo)', url: 'https://kishan-4lm8.onrender.com/checkout.html' },
    ],
    details: [
      'Developed a scalable full-stack app bridging farmers, buyers and agricultural resources.',
      'Designed structured MongoDB schemas for produce listings, farmer profiles and real-time pricing information.',
      'Integrated REST APIs for CRUD operations; mobile-first responsive design for cross-device use.',
      'Includes a cart and checkout flow with delivery details and multiple payment-method options (UI).',
    ],
    role: 'Solo Full-Stack Developer',
    whatILearned:
      'Independently built and deployed a full-stack marketplace powered by Node.js, Express.js, and Mongoose/MongoDB schemas for produce listings and farmer profiles, implemented JWT-based authentication, connected RESTful CRUD endpoints to a mobile-first multi-page frontend (products, cart, checkout UI), and resolved cross-device responsive layout issues.',
  },
  {
    id: 'exambattle',
    title: 'ExamBattle: Competitive Exam Study and Multiplayer Battle Platform',
    period: 'August 2024 - November 2024',
    description:
      'An online exam and learning platform with multiplayer quiz battle mechanics and practice question datasets for competitive exam preparation.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB', 'Mongoose ODM'],
    screenshot: exambattleScreenshot,
    liveUrl: 'https://exambattle-app.onrender.com/',
    githubUrl: 'https://github.com/Shaktipatel826/exambattle',
    extraLinks: [],
    details: [
      'Competitive online exam and learning platform with multiplayer quiz battle mechanics.',
      'Curated and integrated practice question datasets to improve exam preparation and engagement.',
    ],
    role: 'Solo Full-Stack Developer',
    whatILearned:
      'Independently engineered a React, Vite, and Tailwind CSS client backed by Node.js, Express.js, MongoDB (Mongoose), and Socket.io for real-time 1v1 and 3-player quiz battles with server-authoritative timers and scoring, built JWT authentication and spaced-repetition revision tracking, integrated Gemini AI document parsing (PDF/DOCX/CSV/XLSX), and deployed via Render.',
  },
];
