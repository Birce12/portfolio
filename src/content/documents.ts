import type { Download } from './types';

// To publish a new CV or certificate: put the PDF in public/files/ and add an entry here.
export const downloads: Download[] = [
  {
    file: 'Birce_Dervishaliaj_CV_English.pdf',
    kind: 'cv',
    title: { en: 'CV (English)', sq: 'CV (Anglisht)' },
  },
  {
    file: 'Birce_Dervishaliaj_CV_Shqip.pdf',
    kind: 'cv',
    title: { en: 'CV (Albanian)', sq: 'CV (Shqip)' },
  },
  {
    file: 'Birce_Dervishaliaj_ISTQB_certificate.pdf',
    kind: 'certificate',
    title: { en: 'ISTQB® certificate', sq: 'Certifikata ISTQB®' },
  },
];
