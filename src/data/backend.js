import { Bot, BookOpen, Boxes, Building2, Database, FileCheck2, ListFilter, Server, ShieldCheck } from 'lucide-react';

// Backend capabilities, taken from what is actually built in the projects below.
export const backendAreas = [
  {
    icon: ShieldCheck,
    title: 'Authentication & Roles',
    text: 'JWT-based authentication with owner / salesman role-based access control.',
    projects: ['Hisaabi'],
  },
  {
    icon: Building2,
    title: 'Multi-tenant APIs',
    text: 'Separate shop workspaces served by one backend, so each shopkeeper only sees their own data.',
    projects: ['Hisaabi'],
  },
  {
    icon: Server,
    title: 'REST API Design',
    text: 'Structured Express endpoints for job listings, job creation, applications, products and orders.',
    projects: ['Career-Spring', 'Hisaabi'],
  },
  {
    icon: ListFilter,
    title: 'Pagination, Filtering & Search',
    text: 'Server-side pagination, filtering, sorting and search so lists stay fast as data grows.',
    projects: ['Career-Spring', 'Hisaabi'],
  },
  {
    icon: Boxes,
    title: 'Inventory & Order Logic',
    text: 'Draft and confirmed orders, automatic stock updates, restocking, manual adjustments and stock movement history.',
    projects: ['Hisaabi'],
  },
  {
    icon: BookOpen,
    title: 'Customer Ledger',
    text: 'Digital hisaab: opening balances, customer search and filtering in place of paper ledgers.',
    projects: ['Hisaabi'],
  },
  {
    icon: FileCheck2,
    title: 'Validation',
    text: 'Request validation with Zod so bad input is rejected before it reaches the database.',
    projects: ['PrepMint'],
  },
  {
    icon: Database,
    title: 'MongoDB & Mongoose',
    text: 'Schema design and database operations across all three projects.',
    projects: ['Hisaabi', 'Career-Spring', 'PrepMint'],
  },
  {
    icon: Bot,
    title: 'AI & Document Processing',
    text: 'Groq API with Llama 3.3 70B for AI features, plus PDF parsing and Puppeteer in the workflow.',
    projects: ['PrepMint'],
  },
];
