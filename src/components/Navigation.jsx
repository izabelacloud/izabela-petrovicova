import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
export default function Navigation({ home = false }) {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();
  return (
    <header
      className={open ? 'open' : ''}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
      onClick={(event) => {
        if (event.target.closest('a')) setOpen(false);
      }}
    >
      <a href="#/#home" aria-label={'Izabela Petrovicova · ' + t('nav.home')}>
        <svg
          className="mark"
          viewBox="0 0 90 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.3"
          strokeLinejoin="round"
        >
          <circle cx="62" cy="12" r="7" fill="var(--sun)" stroke="none" />
          <path d="M2 43 23 17 30 25 45 4 73 43H2Zm15 0 13-18m5 18 10-18 5 8 4-5M66 33l6-8 15 18H73" />
        </svg>
      </a>
      <nav id="nav">
        <a href="#/#expeditions">{t('site.exp')}</a>
        <a href={home ? '#/#about' : '#/profile'}>{t('site.about')}</a>
        <Link to="/destinations">{t('nav.worldMap')}</Link>
        <Link to="/work">{t('nav.work')}</Link>
      </nav>
      <LanguageSwitcher />
      <Link className="contact" to={home ? '/#contact' : '/contact'}>
        {t('contact.sendButton')}
      </Link>
      <button
        className="menu"
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        aria-label={t('site.menu')}
      >
        <span></span>
        <span></span>
      </button>
    </header>
  );
}
