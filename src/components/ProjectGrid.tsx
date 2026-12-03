import { useState } from 'react';
import { Link } from 'react-router';
import { siGithub } from 'simple-icons';
import { projects } from '../content/projects';
import { useLang } from '../i18n';
import { asset } from './assets';
import Icon, { Logo } from './Icon';

const listed = projects.filter((p) => !p.template);
const tags = [...new Set(listed.flatMap((p) => p.stack))].sort();

export default function ProjectGrid() {
  const { t, l } = useLang();
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? listed.filter((p) => p.stack.includes(tag)) : listed;

  return (
    <>
      <div role="group" aria-label={t('projects.filter')} className="mb-6 flex flex-wrap gap-2">
        {[null, ...tags].map((value) => (
          <button
            key={value ?? ''}
            type="button"
            aria-pressed={tag === value}
            className="chip min-h-8"
            onClick={() => setTag(value)}
          >
            {value ?? t('projects.all')}
          </button>
        ))}
      </div>
      <ul className="grid gap-5 md:grid-cols-2">
        {shown.map((project) => {
          const cover = project.screenshots[0];
          return (
            <li key={project.slug} className="card flex flex-col overflow-hidden">
              {cover && (
                <img
                  src={asset(cover.src)}
                  alt={l(cover.alt)}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="aspect-16/10 w-full border-b border-line bg-[#e8efe8] object-contain"
                />
              )}
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="text-lg">{l(project.title)}</h3>
                <p className="text-sm text-muted">{l(project.summary)}</p>
                {project.liveUrl && (
                  <a className="btn btn-solid" href={project.liveUrl}>
                    <Icon name="external" className="size-4" />
                    {t('projects.visit', { site: new URL(project.liveUrl).hostname })}
                  </a>
                )}
                {project.problem && (
                  <p className="text-sm">
                    <strong>{t('projects.problem')}: </strong>
                    {l(project.problem)}
                  </p>
                )}
                <ul className="space-y-1.5 text-sm">
                  {project.built.map((item) => (
                    <li key={item.en} className="flex gap-2">
                      <Icon name="check" className="mt-1 size-4 text-primary" />
                      {l(item)}
                    </li>
                  ))}
                </ul>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4 border-t border-line pt-3 text-sm">
                  <Link className="link mr-auto" to={`/projects/${project.slug}`}>
                    {t('projects.details')}
                    <span className="sr-only">: {l(project.title)}</span>
                    <Icon name="arrow" className="size-4" />
                  </Link>
                  {project.repoUrl && (
                    <a className="link" href={project.repoUrl}>
                      <Logo path={siGithub.path} className="size-4" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
