import type { Localized } from './types';

export const profile = {
  name: 'Birce Dervishaliaj',
  email: 'dervishaliajbirce@gmail.com',
  phone: '+355 69 664 4862',
  linkedin: 'https://www.linkedin.com/in/bircedervishaliaj/',
  github: 'https://github.com/Birce12',
  location: { en: 'Tirana, Albania', sq: 'Tiranë, Shqipëri' },
  role: { en: 'Full-Stack Developer', sq: 'Zhvillues Full-Stack' },
  stack: 'React · Node.js · PostgreSQL',
  pitch: {
    en: 'I build web applications from the interface to the database, delivering reliable, clean and user-focused solutions.',
    sq: 'Ndërtoj aplikacione web, nga ndërfaqja deri te baza e të dhënave, duke ofruar zgjidhje të besueshme, të pastra dhe të orientuara te përdoruesi.',
  },
  about: [
    {
      en: 'Full-Stack Developer with 3 years of professional experience building web applications with JavaScript, React, Node.js and PostgreSQL. Hands-on experience in frontend and backend development, building and integrating REST APIs, database design and software testing.',
      sq: 'Zhvillues Full-Stack me 3 vite përvojë profesionale në zhvillimin e aplikacioneve web me JavaScript, React, Node.js dhe PostgreSQL. Përvojë praktike në zhvillimin frontend dhe backend, ndërtimin dhe integrimin e REST API-ve, projektimin e bazave të të dhënave dhe testimin e softuerit.',
    },
    {
      en: 'Computer Science graduate and ISTQB Foundation Level certified. Motivated to broaden my technical skills and to contribute to building efficient, functional and reliable software solutions.',
      sq: 'I diplomuar në Shkenca Kompjuterike dhe i certifikuar ISTQB Foundation Level. I motivuar për të zgjeruar kompetencat teknike dhe për të kontribuar në zhvillimin e zgjidhjeve softuerike efikase, funksionale dhe të besueshme.',
    },
  ],
  interests: [
    { en: 'Problem solving', sq: 'Zgjidhja e problemeve' },
    { en: 'Code quality', sq: 'Cilësia e kodit' },
    { en: 'Teamwork', sq: 'Bashkëpunimi në ekip' },
    { en: 'New technologies', sq: 'Teknologjitë e reja' },
  ],
};

export const facts: {
  icon: 'pin' | 'calendar' | 'globe' | 'cap' | 'award';
  label: Localized;
  value: Localized;
}[] = [
  { icon: 'pin', label: { en: 'Location', sq: 'Vendndodhja' }, value: profile.location },
  {
    icon: 'calendar',
    label: { en: 'Experience', sq: 'Përvoja' },
    value: { en: '3 years', sq: '3 vite' },
  },
  {
    icon: 'globe',
    label: { en: 'Languages', sq: 'Gjuhët' },
    value: {
      en: 'Albanian (native), English (professional working proficiency), Italian (elementary)',
      sq: 'Shqip (gjuha amtare), Anglisht (nivel profesional pune), Italisht (nivel fillestar)',
    },
  },
  {
    icon: 'cap',
    label: { en: 'Education', sq: 'Arsimi' },
    value: {
      en: 'BSc Computer Science, Polis University',
      sq: 'Bachelor në Shkenca Kompjuterike, Universiteti Polis',
    },
  },
  {
    icon: 'award',
    label: { en: 'Certification', sq: 'Certifikimi' },
    value: { en: 'ISTQB® Foundation Level', sq: 'ISTQB® Foundation Level' },
  },
];

export const highlights = [
  {
    icon: 'calendar',
    title: { en: '3 years', sq: '3 vite' },
    text: { en: 'Professional experience', sq: 'Përvojë profesionale' },
  },
  {
    icon: 'cap',
    title: { en: 'Bachelor', sq: 'Bachelor' },
    text: { en: 'Computer Science', sq: 'Shkenca Kompjuterike' },
  },
  {
    icon: 'award',
    title: { en: 'ISTQB®', sq: 'ISTQB®' },
    text: { en: 'Foundation Level', sq: 'Foundation Level' },
  },
  {
    icon: 'layers',
    title: { en: 'Full-Stack', sq: 'Full-Stack' },
    text: { en: 'Development', sq: 'Zhvillim' },
  },
] as const;
