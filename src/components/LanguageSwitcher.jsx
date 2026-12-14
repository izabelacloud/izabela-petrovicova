import { useTranslation } from 'react-i18next';
import languages from '../i18n/languages';
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  return (
    <label className="language">
      {i18n.resolvedLanguage} ▾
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
