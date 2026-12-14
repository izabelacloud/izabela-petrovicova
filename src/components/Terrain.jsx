import { useTranslation } from 'react-i18next';
import regions from '../data/regions.json';
import { title } from '../i18n/format';
import { useEffect, useRef } from 'react';
import relief from '../data/relief.json';

// Each 88 × 66 grid is local elevation scaled to 0–255, north first.
// Paint the far ridges first so nearer slopes occlude them.
export default function Terrain({ item }) {
  const { t } = useTranslation();
  const canvas = useRef(null);
  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    const heights = atob(
      item.terrain ? relief[item.terrain] : regions[item.coordinates.join()],
    );
    const h = (x, y) => heights.charCodeAt(y * 88 + x) / 255;
    const point = (x, y) => [
      38 + x * 9.3 + (65 - y) * 1.7,
      230 + y * 3.5 - h(x, y) * 194,
    ];
    ctx.clearRect(0, 0, 1000, 480);
    for (let y = 0; y < 65; y++) {
      for (let x = 0; x < 87; x++) {
        const level = h(x, y);
        const light = Math.min(
          95,
          Math.max(
            14,
            21 +
              level * 54 +
              210 * (h(x + 1, y) - level) +
              95 * (h(x, y + 1) - level),
          ),
        );
        ctx.fillStyle = ctx.strokeStyle =
          'hsl(' + (211 - level * 12) + ' 32% ' + light + '%)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(...point(x, y));
        ctx.lineTo(...point(x + 1, y));
        ctx.lineTo(...point(x + 1, y + 1));
        ctx.lineTo(...point(x, y + 1));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      if (y % 2 === 0) {
        ctx.strokeStyle = 'rgba(240,249,255,.26)';
        ctx.beginPath();
        for (let x = 0; x < 88; x++) ctx.lineTo(...point(x, y));
        ctx.stroke();
      }
    }
    const [x, y] = point(44, 33);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, 28);
    ctx.strokeStyle = '#ffb47c';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#ffb47c';
    ctx.fill();
  }, [item]);
  return (
    <figure className="relief">
      <canvas
        ref={canvas}
        width="1000"
        height="480"
        role="img"
        aria-label={t('site.terrain') + ' · ' + title(item)}
      />
      <figcaption>
        {t('site.scale')} ·{' '}
        {item.terrain ? (
          <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">
            Mapzen &amp; contributors
          </a>
        ) : (
          <a href="https://doi.org/10.1029/2019EA000658">SRTM15+ · GMT 6′</a>
        )}
      </figcaption>
    </figure>
  );
}
