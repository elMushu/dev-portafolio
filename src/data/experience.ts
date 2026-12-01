// Professional experience, most recent first.
// Source of truth: the English resume (CV_Jazer_Torres_EN.pdf, Dec 2026). Where this file adds detail,
// it comes from CLAUDE.md and does not contradict the resume. Keep docs/portfolio-text.md in sync.
// Writing rules: no first person ("I"); "front-end" as an adjective, "front end" as a noun,
// "Front-End" only inside job titles.
// `confirmed` / `validated` stay false until the information is verified. While false,
// the page shows a visible "pending" badge so unverified data is not published by accident.

export interface Metric {
  // What was measured, so the numbers are not ambiguous
  label: string;
  from: string;
  to: string;
  reduction?: string;
  confirmed: boolean;
}

export interface CaseStudy {
  title: string;
  // Context: what this work was about, in one or two sentences
  summary: string;
  // Responsibilities and actions ("what was done"), kept apart from the outcome
  contribution?: string[];
  tags: string[];
  metric?: Metric;
  // Outcome in words, for results without a before/after number
  outcome?: string;
  // Shows a confidentiality note on the card. Off now: the note lives once in the section intro.
  generalized?: boolean;
  validated: boolean;
}

export interface Position {
  title: string;
  period: string;
}

// Key contributions are grouped by theme so they are easy to scan
export interface HighlightGroup {
  theme: string;
  items: string[];
}

export interface Job {
  company: string;
  location: string;
  workMode?: 'On-site' | 'Hybrid' | 'Remote';
  industry?: string;
  // Most recent first
  positions: Position[];
  summary?: string;
  technologies?: string[];
  highlights?: HighlightGroup[];
  caseStudies: CaseStudy[];
  // How the role and the person evolved
  growth?: string;
}

export const jobs: Job[] = [
  {
    company: 'Banregio / Hey Banco',
    location: 'Monterrey, Nuevo León, Mexico',
    workMode: 'Remote',
    industry: 'Digital Banking / Financial Services',
    positions: [
      { title: 'Junior Backend Developer', period: 'Nov 2024 – Aug 2026' },
      { title: 'Backend Development Intern', period: 'Jan 2024 – Nov 2024' },
    ],
    summary:
      'Backend engineering in digital banking: Java and Spring Boot microservices and REST APIs taken to production on OpenShift (Kubernetes), plus internal automation tools. The path ran from Backend Development Intern to Junior Backend Developer, with increasing autonomy and responsibility.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'REST APIs',
      'Microservices',
      'PostgreSQL',
      'Sybase',
      'Redis',
      'JUnit',
      'Mockito',
      'SonarQube',
      'Checkmarx',
      'OpenShift',
      'GitHub Actions',
      'YAML',
      'Claude',
    ],
    highlights: [
      {
        theme: 'Customer authentication refactor',
        items: [
          'Refactored the customer authentication flow across ~12 microservices to retire a legacy user type without affecting individual, business, or sole-proprietor customers; validated it with Android/iOS test matrices and released it to all environments with zero incidents.',
        ],
      },
      {
        theme: 'Microservices development',
        items: [
          'Built and maintained 10+ Java/Spring Boot microservices and REST APIs for Toolbox, an internal platform of ~30 automation tools used by 500+ developers (100–200 active), backed by PostgreSQL, Sybase, and Redis.',
        ],
      },
      {
        theme: 'Testing, quality and production support',
        items: [
          'Wrote unit, integration, and regression tests (JUnit, Mockito), fixed SonarQube and Checkmarx findings, and supported production incidents and deployments in a 10–15-person Scrum team.',
        ],
      },
    ],
    caseStudies: [
      {
        title: 'Process Automation & Toolbox Reporting',
        summary:
          'Toolbox is an internal platform of ~30 automation tools used by 500+ developers (100–200 active). The work focused on replacing manual database queries and changes with self-service flows.',
        contribution: [
          'Built 1 new tool and optimized 8+ existing ones, reducing time and errors for development teams.',
          "Automated Toolbox's daily, weekly, and monthly usage report with Spring Boot, Java Swing, and JasperReports.",
        ],
        tags: [
          'Java',
          'Spring Boot',
          'Java Swing',
          'JasperReports',
          'PostgreSQL',
          'Sybase',
        ],
        metric: {
          label: 'Report generation time',
          from: '~30 min',
          to: '~4 min',
          reduction: '~87% less time',
          confirmed: true,
        },
        validated: true,
      },
      {
        title: 'AI-Assisted Documentation Pipeline',
        summary:
          'A multi-repository AI documentation workflow, released for 3 internal services.',
        contribution: [
          'Turned a documentation template into a multi-repository AI workflow using Claude, GitHub Actions, and service.yaml, and released it for 3 internal services.',
        ],
        tags: ['Claude', 'GitHub Actions', 'YAML', 'Multi-repository workflows'],
        metric: {
          label: 'Run time',
          from: '~15 min',
          to: '~5–7 min',
          reduction: '~53–67% less time',
          confirmed: true,
        },
        validated: true,
      },
      {
        title: 'High Availability Initiative',
        summary:
          'A High Availability initiative at Banregio and Hey Banco to standardize microservice YAML configurations on OpenShift.',
        contribution: [
          'Coordinated with multiple teams to standardize microservice YAML configurations on OpenShift.',
          'Resolved deployment issues.',
        ],
        tags: ['OpenShift', 'YAML', 'Cross-team coordination', 'Troubleshooting'],
        validated: true,
      },
    ],
    growth:
      'Moving from intern to Junior Backend Developer meant gradually taking on more autonomy and responsibility: from guided tasks to refactoring the customer authentication flow across ~12 microservices with zero incidents, coordinating configuration work with other teams, turning a documentation template into an AI workflow, and supporting production incidents and deployments.',
  },
  {
    company: 'OneCard',
    location: 'Montemorelos, Nuevo León, Mexico',
    workMode: 'Hybrid',
    industry: 'Financial Technology / Prepaid Cards',
    positions: [
      {
        title: 'Front-End Development Intern (Part-time)',
        period: 'Jan 2022 – Jul 2023',
      },
    ],
    summary:
      'A part-time internship of approximately 1 year and 7 months, done alongside university studies. It spanned ~5 internal features, with hands-on work in REST API integration, SQL Server and front-end development in a financial technology environment.',
    technologies: [
      'REST APIs',
      'JSON',
      'HTTP',
      'SQL',
      'SQL Server',
      'JavaScript',
      'AJAX',
      'jQuery',
      'HTML',
      'CSS',
      'Bootstrap',
      'Chart.js',
      'Git',
    ],
    highlights: [
      {
        theme: 'REST API integration',
        items: [
          'Integrated REST APIs with the backend team, working with endpoints, parameters, payloads, JSON, HTTP status codes, and response and error handling.',
        ],
      },
      {
        theme: 'Database work and administrative features',
        items: [
          'Wrote SQL Server queries for ~5 internal features, including admin forms and PDF reports, using SELECT, JOIN, INSERT, UPDATE and DELETE statements and validation queries.',
        ],
      },
    ],
    caseStudies: [
      {
        title: 'Transaction Monitoring Application',
        summary:
          'A production transaction-monitoring app used for near-real-time monitoring of OneCard product transactions. The work centered on its front end.',
        contribution: [
          'Built the front end with JavaScript, jQuery, and Chart.js, including 4 near-real-time charts showing successful transactions, failed transactions, transaction volume and recent activity, with approximately 3 hours of transaction history.',
          'Integrated REST APIs with the backend team to display transaction data in near real time.',
          'Implemented visual and audio alerts that trigger after 5+ consecutive failed transactions.',
        ],
        tags: ['Chart.js', 'JavaScript', 'jQuery', 'REST APIs'],
        validated: true,
      },
    ],
    growth:
      'Practical exposure to financial systems, REST API integration, SQL, transaction monitoring and the collaboration between front-end and backend teams.',
  },
  {
    company: 'Universidad de Montemorelos',
    location: 'Montemorelos, Nuevo León, Mexico',
    workMode: 'On-site',
    industry: 'Enterprise / Academic Systems',
    positions: [
      {
        title: 'Software Development Intern (Part-time)',
        period: 'Aug 2019 – Dec 2021',
      },
    ],
    summary:
      'The first professional software development experience: a part-time internship of approximately 2 years and 5 months, delivering 20+ features across ~3 internal systems.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'JPA / Hibernate',
      'Maven',
      'SQL',
      'Oracle',
      'JavaScript',
      'HTML',
      'CSS',
      'jQuery',
      'Bootstrap',
      'Thymeleaf',
      'AJAX',
    ],
    highlights: [
      {
        theme: 'Systems',
        items: [
          'Most of the work went into the Academic System, used daily by students, faculty, and staff, with additional work on the Asset Management System and one more institutional system.',
        ],
      },
      {
        theme: 'Backend and front-end development',
        items: [
          'Worked in a monolithic MVC architecture on business logic, validation, repositories, entities, exception handling, document generation and maintenance of existing applications, and developed and redesigned administrative screens, forms, UI components and asynchronous interactions.',
        ],
      },
      {
        theme: 'Requirements and collaboration',
        items: [
          'Translated requirements from Finance and other departments into system changes within a 6-person team that included developers, interns and a team lead.',
        ],
      },
    ],
    caseStudies: [],
    growth:
      'The work moved from highly guided tasks toward more complex requirements and greater participation in evaluating solutions. This stage set the foundations in Java, Spring, databases, persistence and full-stack development, and it is where the interest in backend engineering began.',
  },
];
