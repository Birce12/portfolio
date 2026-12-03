import { Link } from 'react-router';
import { downloads } from '../content/documents';
import { highlights, profile } from '../content/profile';
import { useLang } from '../i18n';
import { asset } from './assets';
import DownloadButton from './DownloadButton';
import Icon, { type IconName } from './Icon';
import SocialLinks from './SocialLinks';

const floating: { icon: IconName; position: string; delay: string }[] = [
  { icon: 'code', position: 'right-0 top-10', delay: '0s' },
  { icon: 'server', position: 'left-0 bottom-20', delay: '1.2s' },
  { icon: 'database', position: 'right-4 bottom-6', delay: '2.4s' },
];

export default function Hero() {
  const { t, l } = useLang();

  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-40 -z-10 size-[36rem] rounded-full bg-radial from-accent/20 to-transparent"
      />
      <div className="wrap grid items-center gap-8 py-6 md:grid-cols-[1.35fr_1fr] md:py-10 lg:gap-10 lg:py-16">
        <div>
          <p className="inline-block rounded-lg bg-tint px-4 py-1.5 text-sm font-semibold text-primary">
            {l(profile.role)}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl lg:text-6xl">{profile.name}</h1>
          <p className="mt-3 font-mono text-lg font-semibold text-primary sm:text-xl">
            {profile.stack}
          </p>
          <p className="mt-4 max-w-2xl text-lg text-muted">{l(profile.pitch)}</p>
          <div className="mt-7 grid gap-3 min-[480px]:flex min-[480px]:flex-wrap">
            <Link className="btn btn-solid" to={{ pathname: '/', hash: 'projects' }}>
              <Icon name="code" />
              {t('hero.viewProjects')}
            </Link>
            {downloads
              .filter((doc) => doc.kind === 'cv')
              .map((doc) => (
                <DownloadButton key={doc.file} doc={doc} />
              ))}
            <Link className="btn" to={{ pathname: '/', hash: 'contact' }}>
              <Icon name="mail" />
              {t('hero.contact')}
            </Link>
          </div>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <div className="relative order-first mx-auto w-full max-w-64 px-5 py-3 sm:max-w-sm md:order-none md:px-6 md:py-4 lg:max-w-md">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[45%_55%_40%_60%/55%_40%_60%_45%] bg-linear-to-br from-tint to-accent/30"
          />
          <img
            src={asset('photo.webp')}
            alt={t('hero.photoAlt')}
            width={720}
            height={900}
            fetchPriority="high"
            className="relative aspect-4/5 w-full rounded-[42%_58%_20px_20px/32%_38%_20px_20px] object-cover shadow-card"
          />
          {floating.map((item) => (
            <span
              key={item.icon}
              style={{ animationDelay: item.delay }}
              className={`float absolute grid size-11 place-items-center md:size-14 rounded-2xl bg-[#065f46] text-white shadow-card ${item.position}`}
            >
              <Icon name={item.icon} className="size-6 md:size-7" />
            </span>
          ))}
        </div>
      </div>

      <ul className="wrap grid gap-4 pb-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <li key={item.icon} className="card flex items-center gap-4 p-5">
            <span className="badge-icon">
              <Icon name={item.icon} className="size-6" />
            </span>
            <p>
              <strong className="block text-xl">{l(item.title)}</strong>
              <span className="text-sm text-muted">{l(item.text)}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
