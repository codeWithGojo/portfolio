import type { Project } from "../projects";

const repo = "https://github.com/codeWithGojo/GRADE-PATH";
const live = "https://gradepath-theta.vercel.app/";
const doc = (path: string) => `${repo}/blob/main/${path}`;

/**
 * GradePath, the flagship. Checked against the GRADE-PATH repository and live site on 25 December 2026:
 * update `status`, `outcome` and the product states when school accounts open.
 */
export const gradepath: Project = {
  id: "gradepath",
  title: "GradePath — Education Operating System",
  tags: ["EdTech", "Education operating system", "SaaS"],
  status: "Student site live · School accounts not open yet",
  role: "Lead developer on the student site, School Box, Super Admin and the database behind them. A teammate added class insights and the first platform admin page.",
  summary: "GradePath is an integrated education technology ecosystem designed to connect students, schools, universities, parents and educational administrators through academic management, learning tools, institutional operations and examination infrastructure.",
  image: "/previews/gradepath-2026-12-25.jpg",
  imageCaption: "GradePath student site · Captured 25 December 2026",
  imageWidth: 1348, imageHeight: 926,
  why: "Nigerian students work out their grades, revise and practise for JAMB in separate places, while their schools run records, fees and exams somewhere else again. GradePath is built to hold both sides in one system, for secondary schools and universities.",
  built: "Three connected products. GradePath Student covers CGPA and term results, study planning, notes and JAMB practice. School Box runs exams on a school’s own network and handles records, results, fees and staff online. GradePath Super Admin is a separate app for the team that checks new schools and looks after the platform.",
  challenge: "Running a computer-based exam where the power and the internet can both drop. School Box keeps the exam on one computer in the hall, saves each answer as it is tapped and lets a student carry on where they stopped. Time lost to an outage isn’t charged to them.",
  learned: "Checking access in the app is not enough. A test that asked the database directly, as a stranger from another school, found gaps the pages never showed. The rules now live in Postgres as well as on the server.",
  outcome: "The student site is live and works without an account. School Box and GradePath Student are released for Windows. The online school platform is built and tested, and opens to schools once school accounts are switched on.",
  tech: ["JavaScript", "HTML", "CSS", "Node.js", "Electron", "Express", "PostgreSQL", "SQLite", "Drizzle ORM", "Neon", "Vercel", "GitHub Actions"],
  links: [
    { label: "Live site", href: live },
    { label: "GitHub", href: repo },
  ],
  previewNote: "The School Box, Super Admin and dashboard screens show sample data. The people, schools and scores in them are made up.",
  flagship: {
    icon: "/media/gradepath/icon.svg",
    category: "EdTech / Education operating system",
    products: [
      {
        name: "GradePath Student",
        audience: "For university and secondary students",
        state: "Live on the web · Released for Windows",
        copy: "CGPA on a 5.0 or 4.0 scale, term averages from JSS 1 to SS 3, a study room, notes, formulas and a JAMB mock with the real screen layout. It works in the browser without an account and reopens offline.",
        image: "student", alt: "GradePath student dashboard with a CGPA of 4.26, a target line and upcoming tests, using sample data",
        link: { label: "See the example dashboard", href: `${live}demo/student` },
      },
      {
        name: "School Box",
        audience: "For schools, universities and exam centres",
        state: "Exam server released for Windows · Online platform built, not open yet",
        copy: "One computer in the hall runs the exam and students join over the school’s Wi-Fi, with no internet. Online, the same school manages admissions, results, fees, payroll and messages to parents.",
        image: "school-box", alt: "School Box live room listing students in a JAMB mock with their progress, time left and pause controls, using sample data",
        link: { label: "Get the Windows app", href: `${live}download` },
      },
      {
        name: "GradePath Super Admin",
        audience: "For the team that runs the platform",
        state: "Live · Team sign-in only",
        copy: "Checks and approves new schools, answers support tickets, manages plans and watches platform health. It shows counts and account details, never a student’s results.",
        image: "super-admin", alt: "GradePath Super Admin reviewing a new school before approving or refusing it, using sample data",
      },
    ],
    capabilities: [
      { title: "A wall between schools", copy: "Postgres row-level security guards the school tables, so one school’s session can’t read or change another school’s records.", source: { label: "Tenancy notes", href: doc("docs/TENANCY.md") } },
      { title: "Exams without internet", copy: "An Express and SQLite server on one Windows computer serves phones and lab PCs across the school’s own network.", source: { label: "Setup guide", href: doc("school-box/SCHOOL_BOX_SETUP.md") } },
      { title: "A second person for money", copy: "Refunds, discounts, expenses and payroll wait for someone else’s approval. Nobody approves what they asked for, the owner included.", source: { label: "Approval Centre", href: doc("docs/APPROVAL_CENTRE.md") } },
      { title: "A separate control room", copy: "Super Admin has its own address, sign-in and session, and an activity log that nobody can edit.", source: { label: "Super Admin notes", href: doc("docs/SUPER_ADMIN.md") } },
      { title: "A faster first visit", copy: "Scripts that loaded one by one now arrive in a few bundles. On a simulated slow phone connection, the home page’s tools were ready in 4.9 seconds, down from 10.", source: { label: "How it was measured", href: doc("docs/PAGE_LOADING.md") } },
      { title: "Releases that check themselves", copy: "A version tag runs the School Box tests on GitHub Actions, builds both Windows installers and publishes the update.", source: { label: "Release workflow", href: doc(".github/workflows/school-box-release.yml") } },
    ],
    contributions: [
      "Designed and built the student site: grades and CGPA, the study room, practice, the JAMB mock and study notes.",
      "Built School Box: the exam server, the Windows app around it, student and question import, live invigilation and backups.",
      "Built the online school platform: roles, results approval, fees, payroll and parent access, with the Postgres migrations behind them.",
      "Built Super Admin as its own app, apart from the student site.",
      "Set up the automated tests and the Windows release pipeline.",
    ],
    credit: "A teammate built class insights and the first platform admin page. GradePath is published under Dev Boyz.",
    stack: [
      { name: "Student site", items: ["HTML", "CSS", "JavaScript", "Service worker", "Vercel"] },
      { name: "School Box", items: ["Electron", "Express", "SQLite", "Drizzle ORM"] },
      { name: "Platform", items: ["Node.js", "PostgreSQL", "Neon", "Drizzle ORM", "GitHub Actions"] },
    ],
    screens: [
      { image: "results", alt: "School Box results page with the spread of scores and ranked students, using sample data", caption: "School Box results" },
      { image: "exam-phone", phone: true, alt: "A School Box exam question on a phone with subject tabs and a question grid", caption: "Writing an exam on a phone" },
      { image: "parent", alt: "Parent dashboard with a report card, attendance and school notices, using sample data", caption: "The parent dashboard demo" },
      { image: "jamb", alt: "JAMB mock setup with four subjects and a two hour timer", caption: "Setting up a JAMB mock" },
    ],
  },
};
