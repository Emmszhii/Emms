// All site content. Components only map over this, so a new project is one new entry.
// Project labels stay generic until the clients allow their real names (docs/REDESIGN-HANDOFF.md).
// Preview tables are drawn with sample data, never real records.
import cv from '../assets/EmmsCV.pdf';
import photo from '../assets/emms-photo.jpg';

export const profile = {
  first: 'Emmanuel',
  last: 'Manalo',
  photo,
  cv,
  email: 'emmanuelmanalo707@gmail.com',
  intro:
    'Fullstack developer in San Pablo City, Laguna. I build the HR, school and operations systems that offices run their day on.',
  location: ['San Pablo City', 'Laguna, Philippines'],
};

export const about = {
  lead: ['I turn paper forms and spreadsheets into ', 'systems people use every day', '.'],
  paragraphs: [
    'I build the systems that offices, schools and organisations run their day on: HR and payroll, school records, ticketing, inventory and donations. Laravel and Inertia on the back, React and TypeScript on the front.',
    'Developer at Frontline Business Solutions. BS Computer Science, Laguna State Polytechnic University, 2023.',
  ],
  stats: [
    { value: '3,300+', label: 'Commits on client work' },
    { value: '10+', label: 'Business systems shipped' },
    { value: '2018', label: 'First line of code' },
  ],
};

// ui: a drawn interface fragment. A row's last cell may be a number 0–100, drawn as a bar.
export const projects = [
  {
    id: 'hr-payroll',
    name: 'HR & Payroll',
    title: 'HR & Payroll Platform',
    sector: 'HR SaaS',
    year: 2026,
    summary: 'Multi-tenant HR platform: core HR, approvals, payroll.',
    problem: 'HR ran on spreadsheets and chat. Leave, approvals and payroll were typed in twice.',
    built: 'A multi-tenant HR platform where one approval flows from request to payroll. Lead developer.',
    tags: ['Laravel', 'Inertia', 'React 19', 'TypeScript', 'Multi-tenant'],
    ui: {
      title: 'Leave requests · awaiting you',
      count: '3 of 14',
      columns: ['Employee', 'Type', 'Dates', 'Balance'],
      rows: [
        ['J. Santos', 'Vacation', 'Dec 22–26', 60],
        ['M. Reyes', 'Sick', 'Dec 2', 85],
        ['A. Cruz', 'Vacation', 'Jan 2–3', 30],
      ],
      note: 'Approving updates payroll. No re-encoding.',
    },
  },
  {
    id: 'school',
    name: 'School System',
    title: 'School System',
    sector: 'Education',
    year: 2026,
    summary: 'Records, classes and roles for a private academy.',
    problem: 'The school had a front end running on mock data and nothing behind it.',
    built: 'A real Laravel back end with roles for registrars, teachers and parents.',
    tags: ['Laravel', 'Inertia', 'React', 'Role-based access'],
    ui: {
      title: 'Grade 7 · Section A',
      count: '32 learners',
      columns: ['Learner', 'Subject', 'Quarter', 'Progress'],
      rows: [
        ['L. Garcia', 'Math', 'Q2', 78],
        ['P. Ramos', 'Science', 'Q2', 64],
        ['K. Flores', 'English', 'Q2', 91],
      ],
      note: 'Teachers post grades once. Parents see them the same day.',
    },
  },
  {
    id: 'ticketing',
    name: 'Ticketing Desk',
    title: 'Ticketing Desk',
    sector: 'Support',
    year: 2026,
    summary: 'Ticketing for a web department’s clients.',
    problem: 'Issues came in by call, email and walk-in, and some were never followed up.',
    built: 'A ticket workflow with SLA timers, escalation and email updates to the client.',
    tags: ['Laravel', 'Inertia', 'React', 'Queues', 'Mail'],
    ui: {
      title: 'Open tickets · breaching soon',
      count: '4 of 27',
      columns: ['Ticket', 'Client', 'Priority', 'SLA used'],
      rows: [
        ['#1042', 'Client A', 'High', 88],
        ['#1039', 'Client B', 'Normal', 55],
        ['#1035', 'Client C', 'Low', 20],
      ],
      note: 'Escalates on its own when the SLA runs out.',
    },
  },
  {
    id: 'training',
    name: 'Training Hub',
    title: 'Training Hub',
    sector: 'Training',
    year: 2026,
    summary: 'Training batches, trainers and trainees.',
    problem: 'Batches, trainers and trainee records were tracked in separate sheets.',
    built: 'One system for training batches, trainers and trainees, with role-based access.',
    tags: ['Laravel', 'React', 'Role-based access'],
    ui: {
      title: 'Batch 14 · in progress',
      count: '18 trainees',
      columns: ['Trainee', 'Trainer', 'Module', 'Done'],
      rows: [
        ['R. Dela Cruz', 'T. Lim', 'Module 3', 70],
        ['S. Navarro', 'T. Lim', 'Module 2', 45],
        ['E. Bautista', 'G. Tan', 'Module 4', 95],
      ],
      note: 'Trainers see only their own batches.',
    },
  },
  {
    id: 'drs',
    name: 'DisasterResource+',
    title: 'DisasterResource+',
    sector: 'Government',
    year: 2026,
    summary: 'Supply readiness for a city disaster office.',
    problem: 'The city disaster office could not see at a glance which supplies were running low.',
    built: 'A supply readiness system for CDRRMO San Pablo City, with stock levels per item and location.',
    tags: ['Laravel', 'Inertia', 'React'],
    link: { label: 'View the code', href: 'https://github.com/Emmszhii/laravel-drs' },
    ui: {
      title: 'Supply readiness · warehouse',
      count: '6 low',
      columns: ['Item', 'Unit', 'On hand', 'Ready'],
      rows: [
        ['Rice', 'sack', '120', 72],
        ['Drinking water', 'gallon', '340', 90],
        ['Hygiene kits', 'kit', '45', 25],
      ],
      note: 'Low items are flagged before a storm, not during it.',
    },
  },
  {
    id: 'donation',
    name: 'Donation Platform',
    title: 'Donation Platform',
    sector: 'Nonprofit',
    year: 2025,
    summary: 'Donor and donation tracking for a nonprofit.',
    problem: 'Donors and donations were tracked by hand.',
    built: 'A platform that tracks donors, pledges and donations in one place.',
    tags: ['React', 'PHP', 'MySQL'],
    ui: {
      title: 'Pledges · this month',
      count: '42 donors',
      columns: ['Donor', 'Program', 'Pledge', 'Paid'],
      rows: [
        ['Donor 118', 'Education', '₱5,000', 100],
        ['Donor 204', 'Health', '₱2,500', 40],
        ['Donor 091', 'Feeding', '₱1,000', 70],
      ],
    },
  },
  {
    id: 'hris',
    name: 'HR Information',
    title: 'HR Information',
    sector: 'HR',
    year: 2024,
    summary: 'Employee records and HR information.',
    problem: 'Employee records lived in folders and spreadsheets.',
    built: 'An HR information system for employee records, leave and documents.',
    tags: ['React', 'PHP', 'MySQL'],
    ui: {
      title: 'Employees · active',
      count: '128',
      columns: ['Employee', 'Department', 'Since', 'Profile'],
      rows: [
        ['J. Santos', 'Finance', '2019', 100],
        ['M. Reyes', 'Operations', '2021', 80],
        ['A. Cruz', 'IT', '2023', 60],
      ],
    },
  },
  {
    id: 'assets',
    name: 'Asset Inventory',
    title: 'Asset Inventory',
    sector: 'Operations',
    year: 2024,
    summary: 'Company asset inventory.',
    problem: 'Nobody knew which laptop or chair was with whom.',
    built: 'An inventory of company assets, who holds them and their condition.',
    tags: ['React', 'PHP', 'MySQL'],
    ui: {
      title: 'Assets · assigned',
      count: '312',
      columns: ['Asset', 'Holder', 'Tag', 'Condition'],
      rows: [
        ['Laptop', 'J. Santos', 'IT-0142', 90],
        ['Monitor', 'M. Reyes', 'IT-0217', 65],
        ['Office chair', 'A. Cruz', 'FN-0033', 40],
      ],
    },
  },
];

export const stack = [
  ['Back end', 'Laravel 12, Inertia, Sanctum, Reverb', 'Daily'],
  ['Front end', 'React 19, TypeScript, Tailwind CSS', 'Daily'],
  ['Front end', 'Next.js, shadcn/ui', 'Projects'],
  ['Mobile', 'React Native, Expo Router', 'Projects'],
  ['Data', 'PostgreSQL, MySQL, MongoDB', 'Daily'],
  ['Services', 'Python, FastAPI, PuLP', 'Projects'],
  ['Ops', 'Docker, GitHub Actions', 'Daily'],
  ['Workflow', 'Claude Code, AI-assisted review', 'Daily'],
];

export const links = [
  { label: 'GitHub', detail: 'EmmanuelManalo', href: 'https://github.com/EmmanuelManalo' },
  { label: 'LinkedIn', detail: 'emmszhii', href: 'https://www.linkedin.com/in/emmszhii/' },
  { label: 'Résumé', detail: 'PDF', href: cv },
];
