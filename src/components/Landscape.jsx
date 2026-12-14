import places from '../data/places.json';
import { useTranslation } from 'react-i18next';
import { field } from '../i18n/format';
import photos from '../data/landscapes.json';

export function Credit({ item }) {
  const { t } = useTranslation();
  const photo = item.terrain ? photos[item.terrain] : places[item.photo];
  return (
    <span className="photoCredit">
      {!item.terrain && (
        <>
          {t('outdoors.image')} · {photo.label} ·{' '}
        </>
      )}
      <a
        href={photo.source}
        target="_blank"
        rel="noreferrer"
        title={photo.label}
      >
        {photo.license === 'Public domain' || photo.license === 'CC0'
          ? ''
          : '© '}
        {photo.author} / Wikimedia Commons
      </a>{' '}
      ·{' '}
      <a href={photo.href} target="_blank" rel="noreferrer">
        {photo.license}
      </a>{' '}
      · {t('site.crop')}
    </span>
  );
}

export default function Landscape({ item, backdrop = false }) {
  const image = (
    <img
      key={item.terrain}
      loading="lazy"
      alt={field(item, 'title')}
      src={'/landscapes/' + item.terrain + '.webp'}
    />
  );
  if (backdrop) return image;
  return (
    <figure className="peakPhoto">
      {image}
      <figcaption>
        <Credit item={item} />
      </figcaption>
    </figure>
  );
}
