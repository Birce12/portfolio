import {
  siBootstrap,
  siClaude,
  siCss,
  siGit,
  siHtml5,
  siJavascript,
  siJson,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siReact,
  siXml,
} from 'simple-icons';
import type { Localized } from './types';

/** logo omitted = a generic icon is drawn */
interface Skill {
  name: string | Localized;
  logo?: { path: string; hex: string };
}

export const skills: { group: Localized; items: Skill[] }[] = [
  {
    group: { en: 'Frontend Development', sq: 'Zhvillim Frontend' },
    items: [
      { name: 'React', logo: siReact },
      { name: 'JavaScript', logo: siJavascript },
      { name: 'HTML5', logo: siHtml5 },
      { name: 'CSS3', logo: siCss },
      { name: 'Bootstrap', logo: siBootstrap },
    ],
  },
  {
    group: { en: 'Backend Development', sq: 'Zhvillim Backend' },
    items: [
      { name: 'Node.js', logo: siNodedotjs },
      { name: 'REST API' },
      { name: 'JSON', logo: siJson },
    ],
  },
  {
    group: { en: 'Databases', sq: 'Bazat e të dhënave' },
    items: [{ name: 'PostgreSQL', logo: siPostgresql }, { name: 'SQL' }],
  },
  {
    group: { en: 'Software Testing', sq: 'Testim Softueri' },
    items: [
      { name: 'Postman', logo: siPostman },
      { name: { en: 'Static testing', sq: 'Testim statik' } },
      { name: { en: 'Testing tools', sq: 'Mjete testimi' } },
    ],
  },
  {
    group: { en: 'Development Tools', sq: 'Mjete Zhvillimi' },
    items: [
      { name: 'Git', logo: siGit },
      { name: 'VS Code' },
      { name: 'XML', logo: siXml },
      { name: 'Codex' },
      { name: 'Claude', logo: siClaude },
    ],
  },
];
