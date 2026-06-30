export const projects = [
  {
    slug: 'nabd',
    title: 'Nabd — Hospital Management Dashboard',
    period: 'Graduation Project · 2025–2026',
    description:
      'A role-based hospital management web app built with a 10-person team, used to manage clinical staff workflows. I owned the login/authentication module and built out the radiology dashboard, wiring a typed React UI to a live REST backend and shipping JWT-based auth across roles.',
    highlights: [
      'Architected the React + TypeScript SPA with role-based routing and a JWT auth flow (jwt-decode)',
      'Built a multi-role dashboard with Recharts data visualizations and Lucide icons',
      'Connected a radiology overview screen to a live REST API with typed request/response interfaces',
      'Configured Vite + React Compiler and TypeScript strict mode for build performance and type safety',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'JWT', 'Recharts', 'ESLint'],
    github: 'https://github.com/maii-assad/Login-page-Hospital',
    // TODO(Mai): add the live Vercel URL once you have it — CV mentions it's deployed.
    demo: null,
    image: null,
    status: 'In progress',
    featured: true,
  },
  {
    slug: 'depi-qa',
    title: 'QA & Test Automation Suite',
    period: 'DEPI Software Testing Track · 2025',
    description:
      'An end-to-end QA project covering the full testing lifecycle for the Automation Exercise web app — automated UI flows, a documented manual test plan, database validation, and API/performance testing.',
    highlights: [
      'Wrote end-to-end Selenium automation scripts in Java covering complete user flows',
      'Designed a structured manual test plan with functional, boundary, and edge-case coverage',
      'Validated data integrity with SQL-based database testing',
      'Built a Postman collection for REST API testing and ran load tests with JMeter',
    ],
    tech: ['Selenium', 'Java', 'JMeter', 'Postman', 'SQL'],
    github: 'https://github.com/maii-assad/Testing-DEPI',
    demo: null,
    image: null,
    status: 'Tests passing',
    featured: true,
  },
  {
    slug: 'courses-platform',
    title: 'Courses — Multi-Page E-Learning Platform',
    period: 'Personal Project',
    description:
      'A multi-page e-learning front end with login/sign-up, a main feed, course categories, a profile, and a personal learning dashboard, with client-side auth logic and dynamic category filtering.',
    highlights: [
      'Built login.js / signup.js client-side authentication flows',
      'Implemented dynamic course-listing UI with category filtering',
      'Structured a 6-page app (feed, categories, profile, dashboard) with consistent navigation',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/maii-assad/Courses',
    demo: 'https://maii-assad.github.io/Courses/',
    image: '/images/project-courses.png',
    status: 'Live',
    featured: true,
  },
  {
    slug: 'student-club',
    title: 'Student Club Management System',
    period: 'Personal Project',
    description:
      'A multi-role system for managing a student club, with tailored dashboards and separate login/sign-up flows for Students, Members, and Admins, plus profile and document management.',
    highlights: [
      'Built separate auth and dashboard flows for three distinct user roles',
      'Implemented a live search feature (search.js) across club records',
      'Added account management with file-upload support for member documents',
      'ASP.NET back end handling data persistence and role logic',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'ASP.NET'],
    github: 'https://github.com/maii-assad/Student-',
    demo: null,
    image: '/images/project-student-club.png',
    status: 'Stable',
    featured: false,
  },
  {
    slug: 'funny-draw',
    title: 'Funny Draw',
    period: 'Personal Project',
    // TODO(Mai): this project wasn't on your CV — confirm/replace this description and the
    // tech list below (assumed from the live demo: a canvas-based drawing app).
    description:
      'A playful, canvas-based drawing app built to explore browser drawing APIs and interactive front-end mechanics outside of a form-driven UI.',
    highlights: [
      'Implemented freehand drawing using the HTML Canvas API',
      'Built a lightweight, dependency-free interactive UI',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API'],
    github: 'https://github.com/maii-assad/funny_draw-',
    demo: 'https://maii-assad.github.io/funny_draw-/',
    image: '/images/project-funny-draw.png',
    status: 'Live',
    featured: false,
  },
  {
    slug: 'portfolio',
    title: 'Personal Portfolio (v1)',
    period: 'Personal Project',
    description:
      'My original single-page portfolio, hand-built with pure HTML5 and CSS3 — no frameworks, no component libraries — focused on layout, visual hierarchy, and accessible color contrast. The site you are looking at now is its React-rebuilt successor.',
    highlights: [
      'Fully responsive single-page layout built without tables or external libraries',
      'Custom visual hierarchy and accessible color-contrast pass',
    ],
    tech: ['HTML5', 'CSS3'],
    github: 'https://github.com/maii-assad/Portofolio',
    demo: null,
    image: null,
    status: 'Archived',
    featured: false,
  },
];
