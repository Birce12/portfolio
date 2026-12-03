export type Lang = 'en' | 'sq';
export type Localized = Record<Lang, string>;

export interface Project {
  slug: string;
  /** Empty slot to copy; not listed on the site or in the sitemap. */
  template?: boolean;
  title: Localized;
  summary: Localized;
  /** Left out = the heading is hidden. */
  problem?: Localized;
  role?: Localized;
  built: Localized[];
  stack: string[];
  /** Files under public/. The first one is the card cover. */
  screenshots: { src: string; alt: Localized }[];
  /** undefined = none yet, null = not public */
  liveUrl?: string | null;
  repoUrl?: string | null;
  results?: Localized[];
}

export interface Download {
  /** File name inside public/files/ */
  file: string;
  title: Localized;
  kind: 'cv' | 'certificate';
}
