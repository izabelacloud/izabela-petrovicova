import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { note } from '../i18n/format';
import ExpeditionCard from '../components/ExpeditionCard';
import ImageGallery from '../components/ImageGallery';
import { atlas, dateLabel } from '../data/atlas';
import locations from '../data/locations';
import expeditions from '../data/expeditions';

export default function DestinationDetail() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const destination = locations.find((loc) => loc.slug === slug);
  const relatedExpeditions = expeditions.filter(
    (e) => e.terrain && e.location.split(', ').at(-1) === destination?.country,
  );
  if (!destination) {
    return (
      <div className="py-10">
        <p>{t('common.destinationNotFound')}</p>
        <Link to="/destinations" className="text-accent hover:underline">
          {t('common.backToMap')}
        </Link>
      </div>
    );
  }

  const records = atlas.filter(
    (a) => a.country === destination.country && !a.terrain,
  );
  return (
    <div className="space-y-10 py-10">
      <ul className="divide-y divide-stone/40">
        {records.map((a) => (
          <li className="py-4" key={a.id}>
            <strong>
              {a.kind === 'Countries' ? t('site.visits') : a.title}
            </strong>
            {a.kind !== 'Countries' && ' · ' + t('site.' + a.kind)}
            <p>{a.dates.map(dateLabel).join(', ') || t('site.undated')}</p>
            {a.note && <p>{note(a.note)}</p>}
            {a.depth && (
              <p>
                {t('site.depth')} · {a.depth} m
              </p>
            )}
          </li>
        ))}
      </ul>

      {relatedExpeditions.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedExpeditions.map((exp, index) => (
            <ExpeditionCard key={exp.slug} expedition={exp} index={index} />
          ))}
        </div>
      )}

      <ImageGallery images={destination.gallery} />

      <Link
        to="/destinations"
        className="inline-block text-sm font-semibold text-accent hover:underline"
      >
        {t('common.backToMap')}
      </Link>
    </div>
  );
}
