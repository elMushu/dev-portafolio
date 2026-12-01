export const site = {
  name: 'Jazer Torres',
  fullName: 'Ery Jazer Torres Ramos',
  role: 'Backend Software Engineer',
  description:
    'Jazer Torres (Ery Jazer Torres Ramos) is a Backend Software Engineer with 2.5+ years in digital banking, building Java and Spring Boot microservices and REST APIs.',
  location: 'Monterrey, Nuevo León, Mexico',
  availability: 'Open to on-site, hybrid, or remote roles',
  email: 'eryjazer@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eryjazer/',
  // Both live in public/resume/. The site is in English, so English is the main one.
  resumeEn: '/resume/CV_Jazer_Torres_EN.pdf',
  resumeEs: '/resume/CV_Jazer_Torres_ES.pdf',
} as const;

export const navLinks = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#contact', label: 'Contact' },
] as const;
