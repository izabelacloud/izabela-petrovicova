import { date } from '../i18n/format';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import experience from '../data/experience';
import clients from '../data/clients';
import certifications from '../data/certifications';
import social from '../data/social';
export default function Work() {
  const { t, i18n } = useTranslation();
  return (
    <article className="resume">
      <p className="lead">{t('site.summary')}</p>
      <div className="actions print:hidden">
        <a href={social.linkedin}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="5" cy="5" r="2.2" />
            <path d="M3 9h4v12H3zM10 9h4v1.5c3-3.6 8-2 8 3V21h-4v-6.5c0-3-4-3-4 0V21h-4z" />
          </svg>
          LinkedIn
        </a>
        <Link to="/contact">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          {t('contact.sendButton')}
        </Link>
        <button onClick={() => window.print()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9V2h12v7M6 18H2V9h20v9h-4M6 14h12v8H6zM18 11h1" />
          </svg>
          {t('site.print')}
        </button>
      </div>
      <h2>{t('work.executiveSummaryHeading')}</h2>
      <ul className="results">
        {['loyalty', 'deal', 'users', 'portfolio'].map((k, i) => (
          <li key={k}>
            <strong>
              {
                [
                  '$30M',
                  '40%',
                  (20000).toLocaleString(i18n.resolvedLanguage),
                  '$82M+',
                ][i]
              }
            </strong>
            {t('site.' + k)}
          </li>
        ))}
      </ul>
      <h2>{t('work.experienceHeading')}</h2>
      {experience.map((e, i) => {
        const key = 'experience.items.' + e.slug;
        const list = ['achievements', 'responsibilities'].flatMap((k) =>
          t(key + '.' + k, { returnObjects: true, defaultValue: [] }),
        );
        return (
          <details
            key={e.slug}
            open={i === 0}
            className="border-b border-stone/50 py-5"
          >
            <summary className="cursor-pointer">
              <span className="inline-block align-middle w-[90%]">
                <span className="block text-sm">
                  {e.period
                    .split(' - ')
                    .map((v) =>
                      date(
                        v === 'Present'
                          ? v
                          : v.slice(-4) +
                              '-' +
                              String(
                                1 +
                                  'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'
                                    .split(' ')
                                    .indexOf(v.slice(0, 3)),
                              ).padStart(2, '0'),
                      ),
                    )
                    .join(' – ')}{' '}
                  · {e.company}
                </span>
                <span className="block text-xl font-bold">
                  {t(key + '.role')}
                </span>
              </span>
            </summary>
            <div className="max-w-3xl space-y-3 mt-4">
              <p>{t(key + '.scope')}</p>
              <ul className="pl-5 list-disc space-y-1">
                {list.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="text-sm font-semibold">
                {e.technologies.join(' · ')}
              </p>
            </div>
          </details>
        );
      })}
      <h2>{t('leadership.eyebrow')}</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <p>{t('leadership.teamText')}</p>
        <p>{t('leadership.programsText')}</p>
      </div>
      <h2>{t('work.clientsHeading')}</h2>
      <ul className="clientList">
        {clients.map((c) => (
          <li key={c} className="flex gap-2 items-center">
            {c}
          </li>
        ))}
      </ul>
      <h2>{t('work.certificationsHeading')}</h2>
      <ul className="credentials">
        {certifications.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>
    </article>
  );
}
