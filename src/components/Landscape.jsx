import photos from '../data/landscapes.json';

export function Credit({ item }) {
  const photo = photos[item.terrain];
  return (
    <span className="photoCredit">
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
      · Cropped
    </span>
  );
}

export default function Landscape({ item, backdrop = false }) {
  const image = (
    <img
      key={item.terrain}
      loading="lazy"
      alt={photos[item.terrain].label}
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
