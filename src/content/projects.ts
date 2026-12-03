import type { Project } from './types';

const template = (n: number): Project => ({
  slug: `your-project-${n}`,
  template: true,
  title: { en: 'Add your project here', sq: 'Shto projektin tënd këtu' },
  summary: { en: 'Short description', sq: 'Përshkrim i shkurtër' },
  built: [],
  stack: [],
  screenshots: [],
});

export const projects: Project[] = [
  {
    slug: 'rent-a-stroller',
    title: { en: 'Rent a Stroller', sq: 'Rent a Stroller' },
    summary: {
      en: 'Online platform for renting baby strollers and baby gear in Albania, with delivery and pickup in Tirana.',
      sq: 'Platformë online për marrjen me qira të karrocave dhe pajisjeve për bebe në Shqipëri, me dorëzim dhe tërheqje në Tiranë.',
    },
    role: {
      en: 'Contributed to the booking flow, built the admin panel and worked on the data layer.',
      sq: 'Kontribuova në procesin e rezervimit, ndërtova panelin e administrimit dhe punova me të dhënat.',
    },
    built: [
      {
        en: 'Contributed to the booking flow: families pick dates, location and gear type and rent online',
        sq: 'Kontribuova në procesin e rezervimit: familjet zgjedhin datat, vendndodhjen dhe llojin e pajisjes dhe e marrin me qira online',
      },
      {
        en: 'Built the admin panel for bookings, gear inventory, locations and customers',
        sq: 'Ndërtova panelin e administrimit për rezervimet, inventarin e pajisjeve, vendndodhjet dhe klientët',
      },
      {
        en: 'Worked with PostgreSQL/SQL for rentals, availability and user data, served through Node.js APIs',
        sq: 'Punova me PostgreSQL/SQL për qiratë, disponueshmërinë dhe të dhënat e përdoruesve, të shërbyera përmes API-ve në Node.js',
      },
    ],
    stack: ['JavaScript', 'React', 'Node.js', 'PostgreSQL', 'SQL', 'HTML5', 'CSS3', 'REST API'],
    screenshots: [
      {
        src: 'images/rent-a-stroller.webp',
        alt: {
          en: 'Home page of rentastroller.al',
          sq: 'Faqja kryesore e rentastroller.al',
        },
      },
    ],
    liveUrl: 'https://rentastroller.al',
  },
  {
    slug: 'property-management-platform',
    title: { en: 'Property Management Platform', sq: 'Platformë për Menaxhimin e Pronave' },
    summary: {
      en: 'Internal/client work at Coders.al, built from scratch: React UI, Node.js REST APIs and a PostgreSQL schema.',
      sq: 'Punë e brendshme/për klient në Coders.al, e ndërtuar nga e para: ndërfaqe React, REST API në Node.js dhe skemë PostgreSQL.',
    },
    role: {
      en: 'Full-Stack Developer: designed and built the platform from idea to working product.',
      sq: 'Zhvillues Full-Stack: projektova dhe ndërtova platformën nga ideja në një produkt funksional.',
    },
    built: [
      { en: 'React interface for everyday tasks', sq: 'Ndërfaqe React për detyrat e përditshme' },
      {
        en: 'Node.js REST APIs for application logic, workflows and JSON data exchange',
        sq: 'REST API në Node.js për logjikën e aplikacionit, rrjedhat e punës dhe shkëmbimin e të dhënave në JSON',
      },
      { en: 'PostgreSQL schema and SQL queries', sq: 'Skema PostgreSQL dhe query SQL' },
    ],
    stack: ['React', 'Node.js', 'REST API', 'PostgreSQL', 'SQL'],
    screenshots: [
      {
        src: 'images/property-architecture.svg',
        alt: {
          en: 'Architecture diagram: a React UI talks JSON to a Node.js REST API, which queries PostgreSQL',
          sq: 'Diagrama e arkitekturës: ndërfaqja React komunikon me JSON me REST API në Node.js, që pyet PostgreSQL',
        },
      },
    ],
    liveUrl: null,
    repoUrl: null,
  },
  {
    slug: 'portfolio-site',
    title: { en: 'This portfolio site', sq: 'Kjo faqe portofoli' },
    summary: {
      en: 'Bilingual portfolio built with React, TypeScript, i18n and Tailwind CSS.',
      sq: 'Portofol dygjuhësh i ndërtuar me React, TypeScript, i18n dhe Tailwind CSS.',
    },
    built: [
      {
        en: 'Static, bilingual site with light and dark mode and downloadable documents',
        sq: 'Faqe statike dygjuhëshe me pamje të çelët dhe të errët dhe dokumente për shkarkim',
      },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'i18n'],
    screenshots: [
      {
        src: 'images/portfolio.webp',
        alt: { en: 'Home page of this portfolio', sq: 'Faqja kryesore e këtij portofoli' },
      },
    ],
  },
  template(1),
  template(2),
];
