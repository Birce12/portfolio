import { experience } from '../content/experience';
import { useLang } from '../i18n';
import Icon from './Icon';
import Section from './Section';

export default function Experience() {
  const { t, l } = useLang();

  return (
    <Section id="experience" title={t('sections.experience')}>
      <ol className="ml-3 space-y-8 border-l-2 border-line">
        {experience.map((job) => (
          <li key={job.company} className="relative pl-6 sm:pl-10">
            <span
              aria-hidden="true"
              className="absolute top-8 -left-[9px] size-4 rounded-full border-4 border-bg bg-accent"
            />
            <div className="panel">
              <p className="font-mono text-xs text-primary">{l(job.period)}</p>
              <h3 className="mt-2 text-xl">{l(job.role)}</h3>
              <p className="font-semibold text-muted">
                {job.company} · {l(job.place)}
              </p>
              <p className="mt-3 text-sm font-semibold">{l(job.focus)}</p>
              <ul className="mt-4 grid gap-3 text-sm lg:grid-cols-2">
                {job.points.map((point) => (
                  <li key={point.en} className="flex gap-2">
                    <Icon name="check" className="mt-1 size-4 text-primary" />
                    {l(point)}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {job.stack.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
