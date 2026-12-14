import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../components/SectionHeading';
import ExpeditionCard from '../components/ExpeditionCard';
import ImageGallery from '../components/ImageGallery';
import DestinationClock from '../components/DestinationClock';
import { atlas, dateLabel, transit } from '../data/atlas';
import locations from '../data/locations';
import expeditions from '../data/expeditions';

export default function DestinationDetail() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const destination = locations.find((loc) => loc.slug === slug);
  const destinationName = destination
    ? t(`locations.items.${destination.slug}`, {
        defaultValue: destination.country,
      })
    : null;
  const relatedExpeditions = expeditions.filter((exp) =>
    exp.location
      ?.toLowerCase()
      .includes(destination?.country.toLowerCase() ?? '\0'),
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
      <SectionHeading
        eyebrow={t('destinationDetail.eyebrow')}
        title={destinationName}
      />

      <DestinationClock timezone={destination.timezone} />

      {!transit.has(destination.country) &&
        Array.isArray(destination.yearsVisited) &&
        destination.yearsVisited.length > 0 && (
          <p className="text-sm font-semibold text-muted">
            {t('worldMapPage.visitedIn', {
              years: destination.yearsVisited.join(', '),
            })}
          </p>
        )}

      {destination.cities.length > 0 && !transit.has(destination.country) && (
        <p className="text-sm font-semibold text-muted">
          {t('destinationDetail.citiesVisited', {
            cities: destination.cities.join(', '),
          })}
        </p>
      )}
      <ul className="divide-y divide-stone/40">
        {records.map((a) => (
          <li className="py-4" key={a.id}>
            <strong>{a.title}</strong> · {a.kind}
            <p>{a.dates.map(dateLabel).join(', ') || 'Year not recorded'}</p>
            {a.note && <p>{a.note}</p>}
            {a.depth && <p>Maximum logged depth · {a.depth} m</p>}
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
