import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { asset } from '../components/assets';
import { usePageMeta } from '../components/usePageMeta';
import { profile } from '../content/profile';
import { projects } from '../content/projects';
import type { Project } from '../content/types';
import { useLang } from '../i18n';
import NotFound from './NotFound';

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug && !p.template);
  return project ? <Details project={project} /> : <NotFound />;
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="panel mt-5">
      <h2 className="mb-3 text-xl">{title}</h2>
      {children}
    </section>
  );
}

function Details({ project }: { project: Project }) {
  const { t, l } = useLang();
  usePageMeta(`${l(project.title)} | ${profile.name}`, l(project.summary));

  const link = (label: string, url: string | null | undefined) =>
    url !== undefined && (
      <li>
        {url ? (
          <a className="link" href={url}>
            {label}
          </a>
        ) : (
          `${label}: ${t('projects.private')}`
        )}
      </li>
    );

  return (
    <article className="wrap max-w-4xl py-10">
      <Link className="link" to={{ pathname: '/', hash: 'projects' }}>
        ← {t('projects.back')}
      </Link>
      <h1 className="mt-4 text-3xl sm:text-4xl">{l(project.title)}</h1>
      <p className="mt-2 text-lg text-muted">{l(project.summary)}</p>
      {project.problem && (
        <Block title={t('projects.problem')}>
          <p>{l(project.problem)}</p>
        </Block>
      )}
      {project.role && (
        <Block title={t('projects.role')}>
          <p>{l(project.role)}</p>
        </Block>
      )}
      <Block title={t('projects.built')}>
        <ul className="list-disc pl-5">
          {project.built.map((item) => (
            <li key={item.en}>{l(item)}</li>
          ))}
        </ul>
      </Block>
      <Block title={t('projects.stack')}>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </Block>
      {project.screenshots.length > 0 && (
        <Block title={t('projects.screenshots')}>
          <div className="grid gap-4">
            {project.screenshots.map((shot) => (
              <img
                key={shot.src}
                src={asset(shot.src)}
                alt={l(shot.alt)}
                loading="lazy"
                className="w-full rounded-2xl border border-line"
              />
            ))}
          </div>
        </Block>
      )}
      {(project.liveUrl !== undefined || project.repoUrl !== undefined) && (
        <Block title={t('projects.links')}>
          <ul>
            {link(
              project.liveUrl
                ? t('projects.visit', { site: new URL(project.liveUrl).hostname })
                : t('projects.live'),
              project.liveUrl,
            )}
            {link(t('projects.repo'), project.repoUrl)}
          </ul>
        </Block>
      )}
      {project.results && (
        <Block title={t('projects.results')}>
          <ul className="list-disc pl-5">
            {project.results.map((item) => (
              <li key={item.en}>{l(item)}</li>
            ))}
          </ul>
        </Block>
      )}
    </article>
  );
}
