export const profile = {
  name: "Allen Lozada",
  // Put a square photo in /public/images and set its path here,
  // e.g. "/images/portrait.jpg", to replace the monogram.
  portrait: null,
  intro: [
    "I'm a technical lead and full-stack .NET + React engineer in Cebu City, Philippines.",
    "I lead a team of 3, build .NET and React products, and run them in production on Kubernetes.",
  ],
  email: "allenlozada24@gmail.com",
  github: "https://github.com/Gribdd",
  linkedin: "https://www.linkedin.com/in/allen-lozada/",
  resume: "/Allen-Lozada-Resume.pdf",
};

export const highlights = [
  { icon: "terminal", title: "First Code", note: "Technical lead" },
  { icon: "ship", title: "Kubernetes", note: "Staging + production" },
  { icon: "cap", title: "USJ-R", note: "Comp. Eng · 2025" },
];

export const stats = [
  { value: "3", suffix: "", label: "people led" },
  { value: "400", suffix: "+", label: "tickets shipped" },
  { value: "3", suffix: "", label: "client platforms" },
];

export const results = [
  { icon: "gauge", title: "14 s+ to under 100 ms", org: "p95 response time", note: "2,500 simulated users" },
  { icon: "zap", title: "About 10x faster", org: "Admin page, median", note: "5.5 s to 0.5 s" },
  { icon: "shield", title: "Zero failures", org: "30-minute endurance run", note: "Staging cluster" },
];

export const work = [
  {
    title: "Property-management SaaS",
    body: "A platform of 10 repositories: a .NET 10 GraphQL API on Neo4j and PostgreSQL, AppFolio and Yardi syncs, and an MCP server that gives staff audited access through AI assistants.",
    date: "Mar 2026",
  },
  {
    title: "B2B e-commerce platform",
    body: "Federated GraphQL services for storefront and admin, with two-way QuickBooks Desktop sync, GoHighLevel CRM over Kafka and gRPC, and MxMerchant payments.",
    date: "Sep 2025",
  },
  {
    title: "Accounting management system",
    body: "A Hebrew-language system with a .NET 10 Clean Architecture backend, and a React 19 frontend with group-based roles.",
    date: "Mar 2026",
  },
];

export const projects = [
  {
    title: "EBISX — Point of Sale",
    badges: ["Internship", ".NET MAUI", "MySQL"],
    icon: "receipt",
    body: "Point-of-sale system with offline SQLite storage and online sync.",
    link: "https://github.com/Gribdd/Ebisx.POS.Api",
  },
  {
    title: "ViFA — Fish Analysis",
    badges: ["Research", "YOLOv8", "Flask"],
    icon: "fish",
    body: "Grades fish freshness from eye and gill images, with a live-monitoring dashboard.",
  },
  {
    title: "BeatSync — Music",
    badges: ["Mobile", ".NET MAUI"],
    icon: "music",
    body: "Music streaming app with playlists, real-time playback and admin features.",
    link: "https://github.com/Gribdd/beatsync",
  },
  {
    title: "WinWin Cinema — API",
    badges: ["API", "SQL Server", "Docker"],
    icon: "server",
    body: "ASP.NET Web API behind the WinWin Cinema ticketing app.",
    link: "https://github.com/Gribdd/WinWinCinema.Api",
  },
  {
    title: "WinWin Cinema — Desktop",
    badges: ["Desktop", ".NET MAUI"],
    icon: "ticket",
    body: "Movie ticketing app with seat selection, booking and payments.",
    link: "https://github.com/Gribdd/MovieTicketingSystem",
  },
];

export const experience = [
  {
    dates: "Jul 2026 – Now",
    role: "Technical Lead",
    company: "First Code Solution",
    points: [
      "Lead a team of 3 and work directly with the Project Manager.",
      "Manage the staging and production Kubernetes clusters: Helm releases, CI/CD, autoscaling and health probes.",
      "Set up monitoring and email alerts for platform health and failed data syncs.",
      "Built a User Activity audit log of sign-ins and every change users make.",
      "Led the load testing and tuning behind the results below.",
    ],
  },
  {
    dates: "Jan – Jul 2026",
    role: "Full-Stack Developer",
    company: "First Code Solution",
    points: [
      "Built the GraphQL API and React web app of a property-management platform from its first month.",
      "Built an accounting system end to end, and connected an e-commerce platform to QuickBooks and GoHighLevel.",
    ],
  },
  {
    dates: "Sep 2025 – Jan 2026",
    role: "Backend Developer",
    company: "First Code Solution",
    points: [
      "Built federated GraphQL services for a B2B storefront and admin: orders, pricing tiers, tax exemptions and credit applications.",
      "Extended the login service and the shared authorization package used across services.",
    ],
  },
  {
    dates: "Feb – May 2025",
    role: "Software Developer Intern",
    company: "Arsene Software Solutions",
    points: ["Built the EBISX point-of-sale system, with offline storage and online sync."],
  },
];

export const stack = [
  "C#", ".NET 10", "TypeScript", "React", "GraphQL", "PostgreSQL", "Neo4j",
  "Docker", "Kubernetes", "Helm", "Prometheus",
  "JavaScript", "Python", "ASP.NET Core", "HotChocolate", "EF Core", "gRPC",
  "Hangfire", "MCP servers", "Apollo Client", "Redux Toolkit", "Tailwind CSS",
  "Vite", "Redis", "SQL Server", "Kafka", "GitLab CI/CD", "OpenTelemetry", "Seq", "k6",
  "Playwright", "Postman", "Git", "Claude Code",
];
export const stackPreview = 11;

export const education = [
  {
    dates: "May 2025",
    role: "BS Computer Engineering",
    company: "University of San Jose-Recoletos",
  },
];
