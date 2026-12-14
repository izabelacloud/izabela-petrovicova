import { Credit } from './Landscape';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { sports, photoUrl } from '../data/sports';
import './Sports.css';

export default function SportsLinks() {
  const { t } = useTranslation();
  return (
    <div className="sportLinks">
      {['running', 'skiing', 'diving'].map((sport) => (
        <div key={sport}>
          <Link to={'/adventures/' + sport}>
            <img loading="lazy" src={photoUrl(sports[sport][0].photo)} alt="" />
            <span>
              {t('outdoors.' + sport)} <span aria-hidden="true">→</span>
            </span>
          </Link>
          <Credit item={sports[sport][0]} />
        </div>
      ))}
    </div>
  );
}
