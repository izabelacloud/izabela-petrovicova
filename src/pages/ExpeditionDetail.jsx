import { Facts, Relief } from '../components/ClimbJourney';
import { useLocation, useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import ImageGallery from '../components/ImageGallery';
import expeditions from '../data/expeditions';

export default function ExpeditionDetail() {
  const { t, i18n } = useTranslation();
  const { state } = useLocation();
  const { category, slug } = useParams();
  const expedition = expeditions.find(
    (e) => e.terrain && e.category === category && e.slug === slug,
  );

  if (!expedition) {
    return (
      <div className="py-10">
        <p>{t('common.expeditionNotFound')}</p>
        <Link to="/adventures" className="text-accent hover:underline">
          {t('common.backToAdventures')}
        </Link>
      </div>
    );
  }

  const tx = (field) =>
    t(`expeditions.items.${expedition.slug}.${field}`, {
      defaultValue: expedition[field],
    });

  return (
    <div className="space-y-8 py-10">
      {expedition.terrain && (
        <div className="grid items-center gap-6 md:grid-cols-2">
          <Relief item={expedition} />
          <div>
            <Facts item={expedition} />
            {i18n.resolvedLanguage === 'en' ? (
              <>
                {expedition.team && !expedition.team.includes('[VERIFY') && (
                  <p className="font-semibold">{expedition.team}</p>
                )}
                <ul className="list-disc pl-5 mt-3 space-y-1">
                  {expedition.conditions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </>
            ) : (
              <ul className="list-disc pl-5 mt-3 space-y-1">
                {t('expeditions.items.' + slug + '.conditions', {
                  returnObjects: true,
                }).map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
            <Link
              className="inline-block underline mt-5"
              to={'/?climb=' + slug + '#expeditions'}
            >
              {t('site.back')}
            </Link>
          </div>
        </div>
      )}
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-xl font-medium">
            {t('expeditionDetail.why')}
          </h2>
          <p className="mt-2 text-ink/70 dark:text-stone">{tx('why')}</p>
        </div>
        <div>
          <h2 className="font-display text-xl font-medium">
            {t('expeditionDetail.challenge')}
          </h2>
          <p className="mt-2 text-ink/70 dark:text-stone">{tx('challenge')}</p>
        </div>
        <div>
          <h2 className="font-display text-xl font-medium">
            {t('expeditionDetail.moment')}
          </h2>
          <p className="mt-2 text-ink/70 dark:text-stone">{tx('moment')}</p>
        </div>
        <div>
          <h2 className="font-display text-xl font-medium">
            {t('expeditionDetail.lesson')}
          </h2>
          <p className="mt-2 text-ink/70 dark:text-stone">{tx('lesson')}</p>
        </div>
      </div>

      <ImageGallery images={expedition.gallery} />

      <Link
        to={state?.originMap || '/destinations?activity=Climbing&peak=' + slug}
        state={{ mapView: state?.mapView }}
        className="inline-block text-sm font-semibold text-accent hover:underline"
      >
        {state?.originMap ? '← ' : ''}
        {t('nav.worldMap')}
        {!state?.originMap ? ' →' : ''}
      </Link>
    </div>
  );
}
