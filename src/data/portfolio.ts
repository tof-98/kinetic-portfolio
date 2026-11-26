import type { ImageMetadata } from 'astro';
import gym from '../assets/gym.jpg';
import halfMarathon from '../assets/half-marathon.jpg';
import church from '../assets/church-left-side.jpeg';
import art from '../assets/art.jpeg';

export interface Moment {
  title: string;
  image: ImageMetadata;
  objectPosition: string;
}

export const MOMENTS: Moment[] = [
  { title: 'Training', image: gym, objectPosition: 'center' },
  {
    title: 'HALF MARATHON',
    image: halfMarathon,
    objectPosition: 'center 60%',
  },
  { title: 'Sacred Art', image: church, objectPosition: '25% bottom' },
  { title: 'Lost in Art', image: art, objectPosition: '5% bottom' },
];

export const TICK = [
  'Java',
  'Spring Boot',
  'React',
  'PostgreSQL',
  'Docker',
  'SAML SSO',
  'Solr',
  'REST APIs',
  'Linux',
  'TOTP',
  'TypeScript',
  'Security-first',
];

export interface Project {
  n: string;
  hue: string;
  mark: string;
  group: string;
  scale: string;
  name: string;
  desc: string;
  tags: string[];
}

export const HL: Project[] = [
  {
    n: '01',
    hue: 'h-1',
    mark: 'WEB',
    group: 'Platform · Migration',
    scale: 'Lead developer',
    name: 'Legacy Desktop → Web Platform',
    desc: 'Replacing a long-established Windows desktop product with a web application for schools across Germany — lead developer, from specification to implementation: 13 work packages / 130 tickets, 12 of 13 delivered.',
    tags: ['Java', 'Spring', 'React'],
  },
  {
    n: '02',
    hue: 'h-2',
    mark: 'API',
    group: 'API · Integration',
    scale: 'Multi-tenant',
    name: 'Transactional Email API',
    desc: "Integrated Scaleway's transactional email API with custom HTML email templates, cutting delivery of time-critical emails from minutes to seconds — now used by 27 client institutions.",
    tags: ['Java', 'Spring Boot', 'Scaleway'],
  },
  {
    n: '03',
    hue: 'h-3',
    mark: 'SSO',
    group: 'Auth · Security',
    scale: 'Austria + Germany',
    name: 'MFA & SAML SSO',
    desc: "Rolled out TOTP multi-factor auth platform-wide and federated SAML SSO for partner institutions, including a Vorarlberg library partner and Innsbruck's main public library.",
    tags: ['Spring Security', 'TOTP', 'SAML'],
  },
  {
    n: '04',
    hue: 'h-4',
    mark: '★',
    group: 'Full Stack · UX',
    scale: 'Per-institution',
    name: 'Book Star-Rating System',
    desc: 'Optional anonymous-rating prevention with per-institution admin controls. Adopted by 10+ client libraries with very positive feedback.',
    tags: ['Spring Boot', 'PHP', 'Drupal'],
  },
  {
    n: '05',
    hue: 'h-5',
    mark: 'SLR',
    group: 'Search · Feature',
    scale: 'Tiroler Landesmuseen',
    name: 'Solr Autocomplete Search',
    desc: "Autocomplete search and a reusable Drupal filtering module for Tiroler Landesmuseen — one of Innsbruck's largest cultural institutions.",
    tags: ['Solr', 'Drupal', 'JS'],
  },
];

export interface ExperienceEntry {
  kind: 'current' | 'role' | 'education';
  hash: string;
  refPt: string;
  refText: string;
  date: string;
  title: string;
  org: string;
  bullets: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    kind: 'current',
    hash: 'a4f2e1c',
    refPt: 'HEAD →',
    refText: 'main',
    date: '2024 — NOW',
    title: 'Full-Stack Developer',
    org: 'LITTERA Software & Consulting · Hall in Tirol, AT',
    bullets: [
      'Lead developer migrating a legacy Windows desktop product to a cloud-ready web app — independently deriving requirements, architecture, and work packages from the spec (130 tickets in YouTrack).',
      'Diagnosed and fixed a query over-fetching bug causing timeouts on large deliveries (200+ items), cutting load time from 60+ s to under 2 s.',
      'Implemented MFA (TOTP) with Spring Security and SAML SSO with external partners.',
      'Upgraded Uptime Kuma from v1 to v2, migrating the underlying database from SQLite to MariaDB while preserving historical data.',
      'Uses AI assistants purposefully and responsibly across the entire development process — from solution design and implementation planning to code review and refactoring — verifying all output for correctness and security.',
      'Mentored and onboarded a junior developer/intern through technical guidance, structured code reviews, and pair programming.',
    ],
  },
  {
    kind: 'role',
    hash: '3e9a17f',
    refPt: 'tag:',
    refText: 'freelance',
    date: 'Apr – Aug 2023',
    title: 'Freelance Software Developer',
    org: 'Freelance · Project management software · Syria',
    bullets: [
      'Built the complete Gantt module of a project management product with vanilla JavaScript (dhtmlxGantt) and a PHP backend: drag-and-drop scheduling, dependencies, assignment, progress, overdue highlighting, milestone → work package → task hierarchy.',
    ],
  },
  {
    kind: 'education',
    hash: '8c1d09b',
    refPt: 'tag:',
    refText: 'edu',
    date: '2016 — 2022',
    title: 'B.Sc. Software Engineering & Information Systems',
    org: 'Tishreen University · Syria · EQF 6',
    bullets: [
      'Focus on database design, network administration, and software development & analysis.',
    ],
  },
];

export interface SkillDomain {
  name: string;
  ghost?: string;
  note: string;
  items: [string, 1 | 2 | 3][];
}

export const SKILLS: SkillDomain[] = [
  {
    name: 'Backend',
    note: 'daily driver',
    items: [
      ['Java', 3],
      ['Spring Boot', 3],
      ['Spring Security', 2],
      ['JPA / Hibernate', 3],
      ['REST APIs', 3],
      ['Maven', 3],
      ['Multi-Tenant Architecture', 3],
      ['JUnit', 2],
      ['PHP', 2],
      ['Symfony', 2],
      ['Node', 2],
    ],
  },
  {
    name: 'Frontend',
    note: 'ships UI solo',
    items: [
      ['JavaScript', 3],
      ['TypeScript', 3],
      ['HTML / CSS', 3],
      ['Astro', 3],
      ['Tailwind', 2],
      ['React', 2],
    ],
  },
  {
    name: 'Data / DevOps',
    ghost: 'DevOps',
    note: 'production-grade',
    items: [
      ['Git', 3],
      ['Docker', 3],
      ['PostgreSQL', 3],
      ['SQL', 3],
      ['MariaDB', 3],
      ['Linux', 2],
      ['Solr', 2],
      ['Nginx', 2],
    ],
  },
  {
    name: 'Security',
    ghost: 'Security',
    note: 'security-first',
    items: [
      ['Cyber Security', 2],
      ['MFA (TOTP)', 2],
      ['SAML SSO', 2],
      ['JWT', 2],
    ],
  },
];
