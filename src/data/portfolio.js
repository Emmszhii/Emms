// All site content. Components only map over this, so a new project is one new entry.
// Project labels stay generic until the clients allow their real names (docs/REDESIGN-HANDOFF.md).
// Copy is plain language: the problem and what changed for the people using it, no tool names.
// Preview tables are drawn with sample data, never real records.
import cv from '../assets/EmmsCV.pdf';
import photo from '../assets/emms-photo.webp';
import drsShot from '../assets/drs-replenishment.webp';

export const profile = {
  first: 'Emmanuel',
  last: 'Manalo',
  photo,
  cv,
  email: 'contact@emmanuelmanalo.com',
  intro:
    'Web developer in San Pablo City, Laguna. I replace spreadsheets, paper forms and phone calls with systems offices and schools use every day.',
  location: ['San Pablo City', 'Laguna, Philippines'],
};

export const about = {
  lead: ['I turn paper forms and spreadsheets into ', 'systems people use every day', '.'],
  paragraphs: [
    'Most offices I work with run on spreadsheets, paper forms and group chats. Requests get lost, data gets typed in twice and nobody can see the whole picture. I build the system that fixes that, then keep it running.',
    'Web Developer / IT Professional at Frontline Business Solutions since 2024. MS Information Technology in progress; BS Computer Science, Laguna State Polytechnic University, 2023.',
  ],
  stats: [
    { value: '40', label: 'Staff use my systems every day' },
    { value: '10 min', label: 'To release an update, down from an hour' },
    { value: '10×', label: 'Faster pages after tuning' },
  ],
};

// ui: a drawn interface fragment. A row's last cell may be a number 0–100, drawn as a bar.
export const projects = [
  {
    id: 'hr-payroll',
    name: 'HR & Payroll',
    title: 'HR & Payroll Platform',
    sector: 'HR',
    year: 2026,
    stack: 'Laravel · Inertia · React · TypeScript · PostgreSQL',
    summary: 'Leave, approvals and payroll in one place, for several companies.',
    problem: 'HR ran on spreadsheets and chat. Leave, approvals and payroll were typed in twice.',
    built: 'One HR system, shared by several companies, where a single approval flows from the leave request all the way to payroll.',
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
    stack: 'Laravel · React',
    summary: 'Records, classes and grades for a private academy.',
    problem: 'The school had screens that looked finished but nothing behind them, so no record was ever saved.',
    built: 'The working system behind it, where registrars, teachers and parents each see only what they need.',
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
    stack: 'Laravel · React',
    summary: 'Every client issue tracked until it is fixed.',
    problem: 'Issues came in by call, email and walk-in, and some were never followed up.',
    built: 'One place for every issue, with response deadlines, automatic escalation and email updates to the client.',
    ui: {
      title: 'Open tickets · due soon',
      count: '4 of 27',
      columns: ['Ticket', 'Client', 'Priority', 'Time used'],
      rows: [
        ['#1042', 'Client A', 'High', 88],
        ['#1039', 'Client B', 'Normal', 55],
        ['#1035', 'Client C', 'Low', 20],
      ],
      note: 'Escalates on its own when the deadline runs out.',
    },
  },
  {
    id: 'training',
    name: 'Training Hub',
    title: 'Training Hub',
    sector: 'Training',
    year: 2026,
    stack: 'Laravel · React',
    summary: 'Training batches, trainers and trainees in one place.',
    problem: 'Batches, trainers and trainee records were kept in separate sheets.',
    built: 'One system for every batch, where trainers see only their own trainees and progress.',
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
    stack: 'Laravel · Inertia · React · TypeScript · PostgreSQL',
    summary: 'Supply readiness for a city disaster office.',
    problem: 'The city disaster office could not see at a glance what supplies it had or what to buy next.',
    built: 'A system for CDRRMO San Pablo City that shows stock as it changes, plans each quarter’s restocking within budget and replaces the paper request forms.',
    link: { label: 'See the project', href: 'https://github.com/Emmszhii/laravel-drs' },
    // real screen from the project repo (backend/docs/role-access), training data only
    screenshot: { src: drsShot, alt: 'DisasterResource+ replenishment screen: a quarterly budget of ₱200,000 turned into what to buy, item by item (training data)' },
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
    id: 'car-rental',
    name: 'Car Rental',
    title: 'Car Rental & Booking',
    sector: 'Car rental',
    year: 2024,
    summary: 'Online booking and fleet tracking for a car rental business.',
    problem: 'Vehicles and reservations were tracked in spreadsheets.',
    built: 'Customers book online, and staff see every vehicle, booking and employee in one place.',
    ui: {
      title: 'Bookings · this week',
      count: '9 cars out',
      columns: ['Vehicle', 'Customer', 'Dates', 'Booked'],
      rows: [
        ['Sedan 04', 'Customer A', 'Dec 3–5', 100],
        ['SUV 02', 'Customer B', 'Dec 6', 50],
        ['Van 01', 'Customer C', 'Dec 8–9', 70],
      ],
      note: 'No more double bookings on the same car.',
    },
  },
  {
    id: 'donation',
    name: 'Donation Platform',
    title: 'Donation Platform',
    sector: 'Nonprofit',
    year: 2025,
    summary: 'Donors and donations tracked for a nonprofit.',
    problem: 'Donors and donations were tracked by hand.',
    built: 'One place for donors, pledges and payments, so the team knows who gave and who still owes.',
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
    summary: 'Employee records in one place.',
    problem: 'Employee records lived in folders and spreadsheets.',
    built: 'One place for employee records, leave and documents, searchable in seconds.',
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
    summary: 'Who has which company asset, and in what condition.',
    problem: 'Nobody knew which laptop or chair was with whom.',
    built: 'A list of every company asset, who holds it and its condition.',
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

// What I can help with: [what, what it means for you].
export const help = [
  ['Paperwork into systems', 'Spreadsheets and paper forms become one system your team uses every day.'],
  ['Approvals that move', 'Requests go from staff to manager to payroll without anyone retyping them.'],
  ['Online booking and payments', 'Customers book and pay online and get a text when something changes.'],
  ['Dashboards', 'Stock, requests and deadlines at a glance, before they become problems.'],
  ['Automatic routine work', 'Reports, backups and data updates run on their own.'],
  ['Budget planning tools', 'Plans that make the most of a limited budget.'],
];

export const links = [
  { label: 'GitHub', detail: 'Emmszhii', href: 'https://github.com/Emmszhii' },
  { label: 'LinkedIn', detail: 'emmszhii', href: 'https://www.linkedin.com/in/emmszhii/' },
  { label: 'Résumé', detail: 'PDF', href: cv },
];

// How many projects the work list shows before "Show all".
export const featuredCount = 5;

// Client quotes. The section stays hidden while this is empty.
// Only add real quotes, with the person's permission. Example entry:
// { quote: 'Our leave approvals went from days to minutes.', name: 'J. Santos', role: 'HR Manager, Client A' },
export const testimonials = [
  // Real client email (30 Oct 2026), lightly trimmed. Name and organization left out on purpose.
  {
    quote: 'We are largely done from what I can tell. You have all been amazing to work with. Looking forward to completing the phase, and then dreaming a bit about a phase two.',
    name: 'Executive Director',
    role: 'Nonprofit organization, Canada · team project',
  },
];

// Real screenshots: add `screenshot: { src: importedImage, alt: '...' }` to a project
// above (blur private data first). The preview shows it instead of the drawn table.

// Tools used across the projects above (from their composer.json, package.json and CI).
export const tools = ['Laravel', 'PHP', 'React', 'TypeScript', 'Inertia.js', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'GitHub Actions'];

// "How I work": steps and typical timelines. Confirm the price and timelines are yours before going live.
export const process = {
  steps: [
    ['Free call', '30 minutes on where the spreadsheet, paper form or group chat slows your team down.'],
    ['Plan and quote', 'Within two days: what gets built first, the price and the timeline, in writing.'],
    ['Weekly releases', 'You use working screens every week on a test copy, not a demo at the end.'],
    ['Launch and support', 'I train your staff, move your old data over and keep fixing what comes up.'],
  ],
  examples: [
    ['Online booking for a rental business', '2–3 weeks'],
    ['Requests and inventory for an office', '4–6 weeks'],
    ['HR, leave and payroll for several companies', 'Built in phases'],
  ],
  price: 'Most first systems start at ₱30,000.',
};

// Chat links for clients who prefer messaging over email (number from the CV).
export const chat = [
  { label: 'Viber', href: 'viber://chat?number=%2B639761552798' },
  { label: 'WhatsApp', href: 'https://wa.me/639761552798' },
];
