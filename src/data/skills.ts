// Skills grouped by category, exactly as in the English resume (CV_Jazer_Torres_EN.pdf, updated Dec 3, 2026).
// No percentages or levels on purpose: a plain list is more honest and easier to scan.
// Order matters: backend-related categories come first because that is the target role.

export interface SkillCategory {
  name: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    items: ['Java', 'SQL', 'JavaScript'],
  },
  {
    name: 'Frameworks & Libraries',
    items: [
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Spring Security',
      'JPA/Hibernate',
      'Lombok',
      'JasperReports',
      'Thymeleaf',
    ],
  },
  {
    name: 'Architecture & APIs',
    items: ['Microservices', 'REST APIs', 'JWT', 'OpenAPI/Swagger'],
  },
  {
    name: 'Databases & Caching',
    items: ['PostgreSQL', 'Oracle', 'SQL Server', 'Sybase ASE', 'Redis'],
  },
  {
    name: 'Testing & Quality',
    items: ['JUnit', 'Mockito', 'Postman', 'SonarQube', 'Checkmarx'],
  },
  {
    name: 'DevOps & Tools',
    items: [
      'Git',
      'GitHub Actions (CI/CD)',
      'Maven',
      'OpenShift (Kubernetes)',
      'Jira',
    ],
  },
  {
    name: 'AI-Assisted Engineering',
    items: ['Claude', 'Prompt and workflow design', 'GitHub Actions automation'],
  },
  {
    name: 'Practices',
    items: [
      'Agile/Scrum',
      'Code reviews',
      'Incident response',
      'Technical documentation',
    ],
  },
];
