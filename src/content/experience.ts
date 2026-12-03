import type { Localized } from './types';

export const experience: {
  role: Localized;
  company: string;
  place: Localized;
  period: Localized;
  focus: Localized;
  points: Localized[];
  stack: string[];
}[] = [
  {
    role: { en: 'Full-Stack Developer', sq: 'Zhvillues Full-Stack' },
    company: 'Coders.al',
    place: { en: 'Tirana', sq: 'Tiranë' },
    period: {
      en: 'Oct 2023 – Present · Full-time, on-site',
      sq: 'Tetor 2023 – Aktualisht · Me kohë të plotë, në zyrë',
    },
    focus: {
      en: 'Project focus: Property Management Platform',
      sq: 'Fokusi i projektit: Platformë për Menaxhimin e Pronave',
    },
    points: [
      {
        en: 'Designed and built a property management platform from scratch, from idea to working product',
        sq: 'Projektova dhe ndërtova nga e para një platformë për menaxhimin e pronave, nga ideja në një produkt funksional',
      },
      {
        en: 'Created React interfaces that make everyday tasks simple and clear for users',
        sq: 'Krijova ndërfaqe në React që i bëjnë detyrat e përditshme të thjeshta dhe të qarta për përdoruesit',
      },
      {
        en: 'Wrote the Node.js backend and REST APIs for the app’s logic, workflows and JSON data exchange',
        sq: 'Shkrova backend-in në Node.js dhe REST API-të për logjikën e aplikacionit, rrjedhat e punës dhe shkëmbimin e të dhënave në JSON',
      },
      {
        en: 'Designed the PostgreSQL schema and wrote SQL queries to store and retrieve data reliably',
        sq: 'Projektova skemën e PostgreSQL dhe shkrova query SQL për ruajtjen dhe marrjen e të dhënave në mënyrë të besueshme',
      },
      {
        en: 'Tested APIs with Postman; kept the codebase organized with Git',
        sq: 'Testova API-të me Postman dhe e mbajta kodin të organizuar me Git',
      },
      {
        en: 'Used Codex and Claude to speed up coding, debugging and refactoring',
        sq: 'Përdora Codex dhe Claude për të përshpejtuar shkrimin e kodit, debugging-un dhe refaktorimin',
      },
    ],
    stack: ['React', 'Node.js', 'REST API', 'JSON', 'PostgreSQL', 'SQL', 'Postman', 'Git'],
  },
];

export const education: {
  icon: 'cap' | 'award';
  title: Localized;
  place: Localized;
  period: Localized;
  note: Localized;
  /** File in public/files/ offered on the card */
  file?: string;
}[] = [
  {
    icon: 'cap',
    title: { en: 'BSc Computer Science', sq: 'Bachelor në Shkenca Kompjuterike' },
    place: { en: 'Polis University, Tirana', sq: 'Universiteti Polis, Tiranë' },
    period: { en: '2022 – 2025', sq: '2022 – 2025' },
    note: {
      en: 'Complemented by professional experience in web application development.',
      sq: 'I plotësuar me përvojë profesionale në zhvillimin e aplikacioneve web.',
    },
  },
  {
    icon: 'award',
    title: { en: 'ISTQB® Foundation Level', sq: 'ISTQB® Foundation Level' },
    place: { en: 'Brightest', sq: 'Brightest' },
    period: { en: '27 January 2026', sq: '27 janar 2026' },
    note: {
      en: 'Certified in software testing fundamentals, including static testing and testing tools.',
      sq: 'I certifikuar në bazat e testimit të softuerit, përfshirë testimin statik dhe mjetet e testimit.',
    },
    file: 'Birce_Dervishaliaj_ISTQB_certificate.pdf',
  },
];
