import { facts, profile } from '../content/profile';
import { useLang } from '../i18n';
import Icon from './Icon';
import Section from './Section';

export default function About() {
  const { t, l } = useLang();

  return (
    <Section id="about" title={t('sections.about')}>
      <div className="panel grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <span className="badge-icon mb-4">
            <Icon name="user" className="size-6" />
          </span>
          {profile.about.map((paragraph) => (
            <p key={paragraph.en} className="mb-4">
              {l(paragraph)}
            </p>
          ))}
          <h3 className="mt-6 mb-3">{t('about.interests')}</h3>
          <ul className="flex flex-wrap gap-2">
            {profile.interests.map((item) => (
              <li key={item.en} className="chip">
                {l(item)}
              </li>
            ))}
          </ul>
        </div>
        <dl className="space-y-5 border-line lg:border-l lg:pl-8">
          {facts.map((fact) => (
            <div key={fact.icon}>
              <dt className="flex items-center gap-4 text-sm text-muted">
                <span className="badge-icon">
                  <Icon name={fact.icon} />
                </span>
                {l(fact.label)}
              </dt>
              <dd className="pl-15 font-semibold">{l(fact.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
