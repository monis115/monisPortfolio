export const profile = {
  name: "Monis Raza",
  role: "Java Backend Developer",
  company: "Tata Consultancy Services",
  location: "New Delhi, India",
  timezone: "Asia/Kolkata",
  status: "Open to opportunities",
  summary:
    "I build banking systems at Tata Consultancy Services and software for clients through ZorixLab.",
  email: "monisraza2009@gmail.com",
  resume: "/Monis-Raza.pdf",
  github: "https://github.com/monis115",
  linkedin: "https://www.linkedin.com/in/monis-r-0552b715a/",
  leetcode: "https://leetcode.com/u/monisraza2009/",
  studio: "https://zorixlab.com",
  portrait: "/portrait.webp",
};
export const links = {
  GitHub: profile.github,
  LinkedIn: profile.linkedin,
  LeetCode: profile.leetcode,
  Email: "mailto:" + profile.email,
  Resume: profile.resume,
};
export const sections = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Playground",
  "Contact",
];
export const historyData = [
  [
    "Oct 2024 — Present",
    profile.company,
    profile.role,
    "I work on foreign exchange and securities workflows in TCS BaNCS. I built validation for bulk trade settlement, handled cancellations and added source tracking for audits. I trace defects through logs and Oracle SQL, then write regression tests with JUnit.",
    "GEM awards for training and implementation, plus Employee of the Month for change delivery.",
  ],
  [
    "Jun — Dec 2025",
    "Rare Education",
    "Contract Backend Developer",
    "I owned the CampusConnect backend from requirements through deployment and built Angular dashboards for nine roles. I also wrote service tests and set up health checks on AWS.",
    "Part-time · Remote",
  ],
  [
    "Independent",
    "ZorixLab Tech Solutions",
    "Founder & Developer",
    "I work directly with clients to turn business requirements into web applications, backend services and cloud deployments. I also advise teams on scope and architecture.",
    "Consulting · Product development",
  ],
  [
    "2020 — 2024",
    "Narula Institute of Technology",
    "B.Tech in Computer Science",
    "I studied computer science in Kolkata and built a foundation in algorithms, databases and object-oriented design.",
    "CGPA 8.71",
  ],
];
export const skills = {
  Backend: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "Hibernate",
    "JDBC",
    "Spring Data JPA",
    "REST APIs",
    "OAuth 2.0",
    "JUnit",
  ],
  Data: ["Oracle", "MySQL", "PostgreSQL", "Redis", "H2", "SQL"],
  Frontend: [
    "Angular",
    "TypeScript",
    "RxJS",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "React",
  ],
  Infrastructure: [
    "AWS",
    "Amazon S3",
    "Amazon RDS",
    "Elastic Beanstalk",
    "Docker",
    "Nginx",
    "Git",
    "GitHub",
  ],
  Foundations: [
    "Algorithms",
    "Data structures",
    "OOP",
    "Database design",
    "System design",
  ],
};
export const stats = {
  date: "13 Dec 2026",
  repos: 46,
  easy: 174,
  medium: 166,
  hard: 15,
  chef: "190+",
  rank: "5 stars",
};
export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  role: string;
  stack: string[];
  repos: string[];
  live?: string;
  video?: string;
  flow: string[];
  details: Record<string, string>;
};
export const projects: Project[] = [
  {
    slug: "campus",
    name: "CampusConnect",
    category: "Education",
    role: "Contract backend developer · Angular dashboards",
    summary:
      "One admissions platform for nine roles, from the first student application to visa processing and fund release.",
    stack: ["Java 21", "Spring Boot", "Angular", "Redis", "AWS", "MySQL"],
    repos: ["CampusConnect", "CompusConnect"],
    live: "https://rareeduportal.com",
    flow: ["Angular", "Nginx", "Spring Boot", "JPA / RDS"],
    details: {
      "The problem":
        "Students, agents, admissions staff and accountants need different views of the same application. A document request, a visa decision and a payment all have to stay linked to the right student.",
      "Architecture & access":
        "I split the API across 35 controllers with separate service and repository layers. In the deployed system, Spring Security verifies Google sign-in tokens and maps users to dashboard roles. Angular guards handle navigation. Redis stores sessions and cached reads.",
      "Data & API design":
        "Students, document requests and fund releases have separate records. Accountant credit has its own installments and ledger. POST /api/accountant/credits/{creditId}/repay records a payment, while GET /api/accountant/credits/{creditId}/ledger retrieves its history.",
      "The engineering challenge":
        "Repayments, prepayments and foreclosures change the same liability in different ways. I gave each operation a separate endpoint, scheduled interest calculations and exposed a timeline for reviewing changes.",
      Deployment:
        "I deployed a Docker container on AWS Elastic Beanstalk behind Nginx, with Actuator health checks. RDS holds relational data and S3 stores documents.",
      "What I learned":
        "A current balance answers a different question from a ledger. Keeping the history accessible makes financial changes easier to explain. My next step would be retry tests for duplicate payment submissions.",
    },
  },
  {
    slug: "medcore",
    name: "MedCore",
    category: "Healthcare",
    role: "Full-stack developer",
    summary:
      "A hospital desktop and web application that takes staff from patient registration to a printable bill.",
    stack: ["Java 17", "Spring Boot", "Angular", "Electron", "H2"],
    repos: ["MedCoreBackend", "MedCoreFrontend"],
    video: "/walkthrough.mp4",
    flow: ["Angular", "Bill API", "BillService", "JPA / H2"],
    details: {
      "The problem":
        "Staff need to reuse doctor, patient and hospital details when preparing bills. Entering those details again creates opportunities for mistakes.",
      "Architecture & access":
        "The Angular application runs in a browser or an Electron shell. A route guard checks whether a hospital profile exists and sends new installations to setup. This check only controls setup. Staff identity and permissions would need a separate layer.",
      "Data & API design":
        "POST /api/bills/generate accepts a bill. A one-to-many JPA relationship links the bill to its items with cascading writes and orphan removal. The API can retrieve bills by patient or doctor.",
      "The engineering challenge":
        "A PDF needs valid patient and doctor records. BillService resolves both IDs first, reads the hospital header, calls the PDF generator and saves the file path with the bill.",
      Packaging:
        "The Electron build includes the web client and Java backend resources. The local Spring Boot service uses H2. The screenshot shows the actual first-run screen.",
      "What I learned":
        "File generation and database writes can fail independently. I would add recovery for orphaned PDFs and explicit staff authorization before handling clinical data.",
    },
  },
  {
    slug: "zorix",
    name: "ZorixLab",
    category: "Studio",
    role: "Founder & web developer",
    summary:
      "A public home for my software studio, with service discovery, project work and a direct enquiry flow.",
    stack: ["JavaScript", "HTML", "Tailwind CSS", "Google Apps Script"],
    repos: ["ZorixLab"],
    live: profile.studio,
    flow: ["Visitor", "HTML form", "Fetch POST", "Apps Script"],
    details: {
      "The problem":
        "A prospective client may know what is slowing down their business without knowing what software to ask for. The site connects services to examples and an enquiry form.",
      Architecture:
        "I used static HTML pages for services, company information and careers. Tailwind handles layout and JavaScript adds interactive navigation and form submission.",
      "Data & access":
        "The public contact flow sends FormData through a POST request to Google Apps Script. Visitors can enquire without an account. The public frontend does not establish a database schema or the receiving service’s storage policy.",
      "The engineering challenge":
        "Content and lead collection have different hosting needs. A separate form handler lets the pages stay static while enquiries go to a server-side script.",
      "Delivery & lessons":
        "The site is served over HTTPS at zorixlab.com. Separating the form from the page keeps delivery simple but makes submission failures important to surface. I would add automated checks for the complete enquiry flow.",
    },
  },
];
export const faq: Record<string, string> = {
  "Who is Monis?":
    profile.name +
    " is a " +
    profile.role +
    " at " +
    profile.company +
    " in India and founder of ZorixLab Tech Solutions.",
  "Why hire Monis?":
    "He has owned a backend from requirements through AWS deployment and works on banking workflows where validation and audit history matter. He received GEM and Employee of the Month recognition at TCS.",
  "What is his Spring Boot experience?":
    historyData[0][3] +
    " He uses Spring Boot, Spring Data JPA, JDBC and Oracle at TCS. For CampusConnect he built a Spring Boot 3.5 API covering nine roles.",
  "What has he deployed on AWS?": projects[0].details.Deployment,
  "What projects has he built?": projects
    .map((p) => p.name + " — " + p.summary)
    .join(" "),
  "How can I contact him?": profile.email + " · " + profile.linkedin,
  "Where did he study?": historyData[3].slice(1).join(" · "),
  "What are his skills?": Object.values(skills).flat().join(", "),
};
