import { useTranslation } from 'react-i18next';
import languages from '../i18n/languages';
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  return (
    <label className="language">
      <svg
        width="17"
        height="17"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="8.5" />
        <ellipse cx="10" cy="10" rx="4" ry="8.5" />
        <path d="M2 10h16" />
      </svg>
      {i18n.resolvedLanguage}
      <svg width="10" height="7" viewBox="0 0 10 7" aria-hidden="true">
        <path
          d="m1 1 4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
      </svg>
      <select
        aria-label={t('languages.heading')}
        value={i18n.resolvedLanguage}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>
            {l.nativeName}
          </option>
        ))}
      </select>
    </label>
  );
}
