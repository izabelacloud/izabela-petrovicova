import RouteIcon from '../components/RouteIcon';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
export default function Navigation({ home = false }) {
  const [open, setOpen] = useState(false);
  const { t, i18n } = useTranslation();
  return (
    <header
      lang={i18n.resolvedLanguage}
      className={open ? 'open' : ''}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
      onClick={(event) => {
        if (event.target.closest('a')) setOpen(false);
      }}
    >
      <a href="#/#home" aria-label={'Izabela Petrovicova · ' + t('nav.home')}>
        <span className="brandMark">
          <img src="/ip.svg" width="76" height="44" className="mark" alt="" />
          <b>IP</b>
        </span>
      </a>
      <nav id="nav">
        <a href="#/#expeditions">{t('site.exp')}</a>
        <a href="#/profile">{t('site.about')}</a>
        <Link to="/adventures">{t('nav.adventures')}</Link>
        <Link to="/destinations">{t('nav.worldMap')}</Link>
      </nav>
      <LanguageSwitcher />
      <Link className="contact" to={home ? '/#contact' : '/contact'}>
        <RouteIcon />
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
