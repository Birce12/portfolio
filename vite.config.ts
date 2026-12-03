import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { profile } from './src/content/profile.ts';
import { projects } from './src/content/projects.ts';
import en from './src/i18n/en.json' with { type: 'json' };

const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

/** Social tags, JSON-LD, sitemap, robots.txt and one HTML file per route. */
function seo(siteUrl: string): Plugin {
  const site = siteUrl.replace(/\/$/, '');
  const slugs = projects.map((p) => p.slug);
  if (new Set(slugs).size !== slugs.length) throw new Error('Duplicate project slug');
  const published = projects.filter((p) => !p.template);

  return {
    name: 'seo',
    transformIndexHtml: () => [
      ...Object.entries({
        'og:type': 'website',
        'og:title': en.meta.homeTitle,
        'og:description': en.meta.homeDescription,
        'og:url': `${site}/`,
        'og:image': `${site}/og.png`,
        'og:image:width': '1200',
        'og:image:height': '630',
      }).map(([property, content]) => ({
        tag: 'meta',
        attrs: { property, content },
        injectTo: 'head' as const,
      })),
      {
        tag: 'meta',
        attrs: { name: 'twitter:card', content: 'summary_large_image' },
        injectTo: 'head',
      },
      {
        tag: 'script',
        injectTo: 'head',
        attrs: { type: 'application/ld+json' },
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.name,
          jobTitle: 'Full-Stack Developer',
          url: `${site}/`,
          image: `${site}/photo.webp`,
          email: `mailto:${profile.email}`,
          address: { '@type': 'PostalAddress', addressLocality: 'Tirana', addressCountry: 'AL' },
          worksFor: { '@type': 'Organization', name: 'Coders.al' },
          alumniOf: { '@type': 'CollegeOrUniversity', name: 'Polis University' },
          sameAs: [profile.linkedin, profile.github],
        }),
      },
    ],
    closeBundle() {
      const html = readFileSync('dist/index.html', 'utf8');
      const page = (title: string, description: string, path = '/') =>
        html
          .replace(/(property="og:title"\s+content=")[^"]*/, (_, s: string) => s + escape(title))
          .replace(
            /(property="og:description"\s+content=")[^"]*/,
            (_, s: string) => s + escape(description),
          )
          .replace(/(property="og:url"\s+content=")[^"]*/, (_, s: string) => s + site + path)
          .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
          .replace(
            /(name="description"\s+content=")[^"]*/,
            (_, start: string) => start + escape(description),
          );
      for (const project of projects) {
        mkdirSync(`dist/projects/${project.slug}`, { recursive: true });
        writeFileSync(
          `dist/projects/${project.slug}/index.html`,
          page(
            `${project.title.en} | ${profile.name}`,
            project.summary.en,
            `/projects/${project.slug}`,
          ),
        );
      }
      writeFileSync(
        'dist/404.html',
        page(en.meta.notFoundTitle, en.notFound.text).replace(
          '</head>',
          '<meta name="robots" content="noindex"></head>',
        ),
      );
      const urls = ['/', ...published.map((p) => `/projects/${p.slug}`)];
      const entries = urls.map((url) => `  <url><loc>${site}${url}</loc></url>`).join('\n');
      writeFileSync(
        'dist/sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      );
      writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl =
    env.SITE_URL || (vercel ? `https://${vercel}` : 'https://TODO-your-domain.example');

  return {
    base: env.BASE_PATH || '/',
    plugins: [react(), tailwindcss(), seo(siteUrl)],
    define: {
      __FILES__: JSON.stringify(existsSync('public/files') ? readdirSync('public/files') : []),
    },
  };
});
