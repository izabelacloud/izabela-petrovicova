import { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import languages from '../i18n/languages';
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    if (!open) return;
    function outside(e) {
      if (!root.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  return (
    <div
      className="language"
      ref={root}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          trigger.current.focus();
        }
      }}
    >
      <button
        ref={trigger}
        className="langTrigger"
        aria-label={t('languages.heading') + ' · ' + i18n.resolvedLanguage}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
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
      </button>
      {open && (
        <div className="languageMenu">
          {languages.map((l) => (
            <button
              key={l.code}
              lang={l.code}
              aria-pressed={i18n.resolvedLanguage === l.code}
              onClick={() => {
                i18n.changeLanguage(l.code);
                setOpen(false);
                trigger.current.focus();
              }}
            >
              {l.nativeName}
              <span>{l.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
