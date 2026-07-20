import {
  backend,
  creator,
  mobile,
  web,
  javascript,
  html,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  python,
  nirma,
  liu,
  match,
  book,
  movie,
  custom,
  probuddy,
  brik,
} from "../assets";

export const navLinks = [
  { id: "about", title: "Profile" },
  { id: "work", title: "Leadership" },
  { id: "services", title: "Services" },
  { id: "contact", title: "Contact" },
];

export const contactEmail = "Outsourcing.bookkeepermitesh@gmail.com";

const services = [
  {
    title: "Group CFO Leadership",
    icon: web,
    summary:
      "Executive finance leadership for governance, growth, reporting discipline, capital allocation, and board-level decision support.",
  },
  {
    title: "Virtual CFO & Controller",
    icon: mobile,
    summary:
      "Scalable finance leadership for startups, SMEs, PE-backed businesses, and multinational teams needing senior oversight.",
  },
  {
    title: "Global Accounting Operations",
    icon: backend,
    summary:
      "End-to-end R2R, P2P, O2C, payroll, fixed assets, intercompany, statutory reporting, and multi-entity consolidation.",
  },
  {
    title: "Finance Transformation",
    icon: creator,
    summary:
      "ERP implementation, automation, KPI reporting, SOPs, internal controls, and shared services operating model design.",
  },
];

const technologies = [
  { name: "IFRS", icon: html },
  { name: "US GAAP", icon: javascript },
  { name: "Ind AS", icon: reactjs },
  { name: "FP&A", icon: tailwind },
  { name: "ERP", icon: nodejs },
  { name: "Treasury", icon: mongodb },
  { name: "Controls", icon: python },
  { name: "Governance", icon: git },
];

const experiences = [
  {
    title: "Group Chief Financial Officer",
    company_name: "Current executive leadership mandate",
    icon: brik,
    iconBg: "#1f2937",
    date: "Current",
    points: [
      "Leading group finance strategy, governance, controllership, reporting cadence, working capital discipline, and executive decision support.",
      "Partnering with leadership teams to improve profitability, strengthen compliance, and build scalable finance infrastructure.",
      "Overseeing finance operations across accounting, FP&A, consolidation, treasury, audit, taxation, and statutory reporting.",
    ],
  },
  {
    title: "Senior Director - Global Finance",
    company_name: "US-based multinational organization",
    icon: liu,
    iconBg: "#334155",
    date: "Prior leadership role",
    points: [
      "Managed global finance operations supporting North America, Europe, and APAC with cross-functional teams of up to 150 finance professionals.",
      "Drove standardization across accounting close, management reporting, internal controls, compliance, and finance service delivery.",
      "Collaborated with business leaders on budgeting, forecasting, performance analysis, and operational finance priorities.",
    ],
  },
  {
    title: "Director - Global Finance",
    company_name: "Multinational finance operations and shared services",
    icon: nirma,
    iconBg: "#475569",
    date: "Prior leadership role",
    points: [
      "Built scalable finance teams across GCC and shared services environments for manufacturing, staffing, export, and service-led businesses.",
      "Led ERP implementation, process automation, KPI development, SOP enhancement, and finance organization restructuring.",
      "Supported audit management, tax compliance, revenue recognition, financial due diligence, and integration initiatives.",
    ],
  },
];

const testimonials = [
  {
    metric: "19+",
    label: "Years of progressive finance leadership",
  },
  {
    metric: "150",
    label: "Finance professionals led across global teams",
  },
  {
    metric: "3",
    label: "Major reporting frameworks: IFRS, US GAAP, Ind AS",
  },
];

const projects = [
  {
    name: "Outsourced Accounting & Bookkeeping",
    description:
      "Reliable monthly accounting, close support, reconciliations, ledger hygiene, AP, AR, payroll coordination, and management-ready books.",
    tags: [
      { name: "Startups", color: "blue-text-gradient" },
      { name: "SMEs", color: "green-text-gradient" },
      { name: "CPA Firms", color: "orange-text-gradient" },
    ],
    image: match,
  },
  {
    name: "Financial Reporting & Consolidation",
    description:
      "Multi-entity reporting, group consolidation, statutory schedules, variance analysis, board packs, and accurate stakeholder reporting.",
    tags: [
      { name: "IFRS", color: "blue-text-gradient" },
      { name: "US GAAP", color: "green-text-gradient" },
      { name: "Ind AS", color: "orange-text-gradient" },
    ],
    image: book,
  },
  {
    name: "FP&A, Budgeting & Forecasting",
    description:
      "Operating plans, rolling forecasts, cash flow visibility, KPI dashboards, profitability analysis, and leadership performance reviews.",
    tags: [
      { name: "Planning", color: "blue-text-gradient" },
      { name: "Forecasting", color: "green-text-gradient" },
      { name: "KPIs", color: "orange-text-gradient" },
    ],
    image: movie,
  },
  {
    name: "M&A, Controls & Transformation",
    description:
      "Financial due diligence, post-merger integration support, ERP implementation, internal controls, SOP development, and finance process outsourcing.",
    tags: [
      { name: "M&A", color: "blue-text-gradient" },
      { name: "ERP", color: "green-text-gradient" },
      { name: "Controls", color: "orange-text-gradient" },
    ],
    image: custom,
  },
];

const certifications = [
  {
    name: "Financial Leadership",
    provider: "CFO Office",
    description:
      "FP&A, budgeting, forecasting, controllership, reporting, consolidation, treasury, revenue recognition, and strategic business partnering.",
  },
  {
    name: "Global Operations",
    provider: "GCC and Shared Services",
    description:
      "R2R, P2P, O2C, payroll, fixed assets, intercompany accounting, statutory reporting, and multi-region finance delivery.",
  },
  {
    name: "Governance & Compliance",
    provider: "IFRS, US GAAP, Ind AS",
    description:
      "Audit management, taxation, internal controls, SOPs, financial due diligence, and compliance-ready finance processes.",
  },
  {
    name: "Transformation",
    provider: "ERP, Automation, Reporting",
    description:
      "ERP implementation, process standardization, automation, KPI development, and finance operating model redesign.",
  },
];

const markets = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Middle East",
  "North America",
  "Europe",
  "APAC",
];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  certifications,
  markets,
  probuddy,
};
