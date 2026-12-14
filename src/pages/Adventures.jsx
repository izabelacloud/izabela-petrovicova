import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  MountainIcon,
  DivingIcon,
  SkiingIcon,
  CompassIcon,
  RunningIcon,
} from '../components/AdventureIcons';
import stats from '../data/stats';
import StatDisplay from '../components/StatDisplay';
export default function Adventures() {
  const { t } = useTranslation();
  return (
    <>
      <StatDisplay stats={stats} />
      <div className="directory">
        {['mountains', 'diving', 'skiing', 'running', 'travel'].map((k, i) => {
          const Icon = [
            MountainIcon,
            DivingIcon,
            SkiingIcon,
            RunningIcon,
            CompassIcon,
          ][i];
          return (
            <Link
              key={k}
              to={k === 'travel' ? '/destinations' : '/adventures/' + k}
            >
              <Icon className="size-10" />
              <div>
                <h2>
                  {t(
                    k === 'running'
                      ? 'site.Running'
                      : 'adventures.' + k + 'Label',
                  )}
                </h2>
                <p>
                  {t(
                    k === 'running'
                      ? 'home.calloutRunnerLine'
                      : 'adventures.' + k + 'Desc',
                  )}
                </p>
              </div>
              <span>→</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
