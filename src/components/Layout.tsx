import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { profile } from '../content/profile';
import { setLang, useLang } from '../i18n';
import Icon from './Icon';
import { useActiveSection } from './useActiveSection';

const sections = ['about', 'skills', 'projects', 'experience', 'education', 'contact'] as const;

export default function Layout() {
  const { t, lang } = useLang();
  const { pathname, hash, key } = useLocation();
  const active = useActiveSection(sections, pathname, hash);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark', !dark);
    localStorage.setItem('theme', dark ? 'light' : 'dark');
    setDark(!dark);
  };

  return (
    <>
      <a href="#main" className="btn btn-solid sr-only z-20 focus:not-sr-only focus:fixed">
        {t('nav.skip')}
      </a>
      <header className="sticky top-0 z-10 border-b border-line bg-card/90 backdrop-blur">
        <div className="wrap flex flex-wrap items-center gap-x-3 py-3">
          <Link to="/" className="mr-auto flex items-center gap-3 font-bold">
            <span aria-hidden="true" className="text-3xl font-black tracking-tighter text-primary">
              BD
            </span>
            <span className="sr-only sm:not-sr-only">{profile.name}</span>
          </Link>
          <nav
            id="nav"
            aria-label={t('nav.main')}
            className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col pt-2 lg:order-none lg:mr-auto lg:flex lg:w-auto lg:flex-row lg:gap-5 lg:pt-0 xl:gap-8`}
          >
            {sections.map((id) => (
              <Link
                key={id}
                to={{ pathname: '/', hash: id }}
                aria-current={active === id ? 'location' : undefined}
                className="border-b-2 border-transparent py-2 text-sm font-medium hover:text-primary aria-[current]:border-primary aria-[current]:text-primary"
                onClick={() => setOpen(false)}
              >
                {t(`nav.${id}`)}
              </Link>
            ))}
          </nav>
          <div
            role="group"
            aria-label={t('nav.language')}
            className="flex rounded-full bg-tint p-1"
          >
            {(['en', 'sq'] as const).map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                className="min-h-8 rounded-full px-3 text-xs font-semibold"
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="badge-icon !size-10 !rounded-full"
            aria-label={t(dark ? 'nav.lightMode' : 'nav.darkMode')}
            onClick={toggleTheme}
          >
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <button
            type="button"
            className="badge-icon !size-10 lg:!hidden"
            aria-label={t('nav.menu')}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="wrap border-t border-line py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
