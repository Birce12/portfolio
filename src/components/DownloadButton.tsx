import type { Download } from '../content/types';
import { useLang } from '../i18n';
import { asset } from './assets';
import Icon from './Icon';

/** Renders nothing until the file exists in public/files/. */
export default function DownloadButton({ doc }: { doc: Download }) {
  const { t, l } = useLang();
  if (!__FILES__.includes(doc.file)) return null;
  return (
    <a className="btn" href={asset(`files/${encodeURIComponent(doc.file)}`)} download>
      <Icon name="download" />
      {t('hero.download')} {l(doc.title)}
    </a>
  );
}
