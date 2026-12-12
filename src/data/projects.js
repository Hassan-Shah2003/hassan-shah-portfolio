export const projects = [
  {
    number: '01', name: 'Hisaabi', category: 'SHOP MANAGEMENT · SAAS · MERN',
    description: 'A multi-tenant shop management and inventory platform for wholesale shopkeepers. Hisaabi is being built to replace manual hisaab (paper ledger) records with a digital workspace for products, stock, customers and sales.',
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'TanStack Query'],
    accent: 'lime', type: 'dashboard', status: 'In development',
    highlights: [
      'Designed multi-tenant REST APIs with JWT authentication and owner/salesman role-based access',
      'Built confirmed orders and draft-order workflows with stock updates',
      'Implemented restocking, manual stock adjustments and stock movement history',
      'Developed customer ledger features including opening balances, search and filtering',
    ],
    link: '', github: '', privateNote: 'Personal project · Private repository',
  },
  {
    number: '02', name: 'Career-Spring', category: 'JOB PORTAL · FULL-STACK',
    description: 'A full-stack job portal that connects job seekers with companies. Built with a four-member team, where I contributed to backend development and led team collaboration.',
    stack: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    accent: 'violet', type: 'careers', status: 'Live project',
    highlights: [
      'Developed RESTful APIs for job listings, job creation and application management',
      'Implemented backend functionality for pagination, filtering, sorting and database operations',
      'Collaborated with a four-member team as team leader',
    ],
    link: 'https://career-spring-frontend.netlify.app/',
    github: 'https://github.com/Hassan-Shah2003/career-spring-backend',
    frontend: 'https://github.com/Hassan-Shah2003/Career-Spring-FrontEnd',
  },
  {
    number: '03', name: 'PrepMint', category: 'AI · WEB APPLICATION',
    description: 'An AI-powered web application built with modern frontend and backend technologies, integrating large language model capabilities into practical application workflows.',
    stack: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Groq API'],
    accent: 'blue', type: 'ai', status: 'Personal project',
    highlights: [
      'Integrated Groq API with the Llama 3.3 70B model for AI-powered functionality',
      'Worked with PDF parsing for document processing',
      'Used Zod validation and Puppeteer in application workflows',
    ],
    link: '', github: 'https://github.com/Hassan-Shah2003/PrepMint',
  },
];

export const skillGroups = [
  { title: 'Frontend', items: ['JavaScript (ES6+)', 'React.js', 'Next.js', 'HTML5 & CSS3', 'Tailwind CSS', 'Responsive Web Design'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'RESTful API Development', 'Zod Validation'] },
  { title: 'Data & Developer Tools', items: ['MongoDB & Mongoose', 'TanStack Query', 'Git & GitHub'] },
];
