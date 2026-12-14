import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <section className="flex flex-col items-center py-20 text-center">
      <p className="font-display text-6xl font-medium text-accent/30">404</p>

      <p className="mt-2 text-ink/60 dark:text-stone">{t('notFound.text')}</p>
      <Link to="/" className="mt-6 font-bold hover:bg-accent-dark">
        {t('notFound.backHome')}
      </Link>
    </section>
  );
}
