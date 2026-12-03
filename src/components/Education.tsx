import { downloads } from '../content/documents';
import { education } from '../content/experience';
import { useLang } from '../i18n';
import DownloadButton from './DownloadButton';
import Icon from './Icon';
import Section from './Section';

export default function Education() {
  const { t, l } = useLang();
  // Documents already offered on a card are not repeated below.
  const other = downloads.filter((doc) => !education.some((item) => item.file === doc.file));

  return (
    <Section id="education" title={t('sections.education')}>
      <ul className="grid gap-5 md:grid-cols-2">
        {education.map((item) => {
          const doc = downloads.find((d) => d.file === item.file);
          return (
            <li key={item.title.en} className="card flex flex-col items-start gap-2 p-6">
              <span className="badge-icon mb-2">
                <Icon name={item.icon} className="size-6" />
              </span>
              <h3 className="text-lg">{l(item.title)}</h3>
              <p className="font-semibold text-muted">{l(item.place)}</p>
              <p className="font-mono text-xs text-primary">{l(item.period)}</p>
              <p className="mb-2 text-sm">{l(item.note)}</p>
              {doc && (
                <div className="mt-auto">
                  <DownloadButton doc={doc} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <h3 className="mt-8 mb-3">{t('sections.documents')}</h3>
      <div className="flex flex-wrap gap-3">
        {other.map((doc) => (
          <DownloadButton key={doc.file} doc={doc} />
        ))}
      </div>
    </Section>
  );
}
