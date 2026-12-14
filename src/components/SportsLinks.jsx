import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { pictures, photoUrl } from '../data/sports';
import './Sports.css';

export default function SportsLinks() {
  const { t } = useTranslation();
  return (
    <div className="sportLinks">
      {['running', 'skiing', 'diving'].map((sport) => (
        <Link key={sport} to={'/adventures/' + sport}>
          <img loading="lazy" src={photoUrl(pictures[sport][0])} alt="" />
          <span>
            {t('outdoors.' + sport)} <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
