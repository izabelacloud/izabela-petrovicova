import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CareerTimeline from '../components/CareerTimeline';
import CompanyLogoBadge from '../components/CompanyLogoBadge';
import experience from '../data/experience';
import clients from '../data/clients';
import certifications from '../data/certifications';
import executiveSummary, { summary } from '../data/executiveSummary';
import social from '../data/social';
export default function Work() {
  const { t } = useTranslation();
  return (
    <article className="resume">
      <p className="uppercase tracking-widest text-sm mb-3">
        Izabela Petrovicova · Melbourne
      </p>
      <h1>{t('work.title')}</h1>
      <p className="max-w-3xl text-lg">{summary}</p>
      <div className="flex gap-6 my-6 flex-wrap underline underline-offset-4 print:hidden">
        <a href={social.linkedin}>LinkedIn</a>
        <Link to="/contact">Send a message</Link>
        <button className="cursor-pointer" onClick={() => window.print()}>
          Print or save résumé
        </button>
      </div>
      <h2>{t('work.executiveSummaryHeading')}</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {executiveSummary.map((x) => (
          <li key={x} className="border-l-2 border-accent pl-4">
            {x}
          </li>
        ))}
      </ul>
      <h2>{t('work.experienceHeading')}</h2>
      <div className="print:hidden">
        <CareerTimeline items={experience} />
      </div>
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
                  {e.period} · {e.company}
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
      <ul className="flex flex-wrap gap-5">
        {clients.map((c) => (
          <li key={c} className="flex gap-2 items-center">
            <CompanyLogoBadge company={c} className="size-7 text-xs" />
            {c}
          </li>
        ))}
      </ul>
      <h2>{t('work.certificationsHeading')}</h2>
      <ul className="grid md:grid-cols-2 gap-2">
        {certifications.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>
    </article>
  );
}
