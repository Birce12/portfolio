import { Link } from 'react-router';
import { usePageMeta } from '../components/usePageMeta';
import { useLang } from '../i18n';

export default function NotFound() {
  const { t } = useLang();
  usePageMeta(t('meta.notFoundTitle'), t('notFound.text'));
  return (
    <div className="wrap py-24 text-center">
      <h1 className="text-3xl">404: {t('notFound.title')}</h1>
      <p className="my-4">{t('notFound.text')}</p>
      <Link className="btn btn-solid" to="/">
        {t('notFound.home')}
      </Link>
    </div>
  );
}
