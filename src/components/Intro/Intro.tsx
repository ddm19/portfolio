import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faTag, faUsers } from '@fortawesome/free-solid-svg-icons';
import { planPrices } from 'config/site';
import styles from './Intro.module.scss';

interface IntroProps {
  namespace: 'hero' | 'webHero';
}

const FACTS = [
  { id: 'who', icon: faUsers },
  { id: 'where', icon: faLocationDot },
  { id: 'price', icon: faTag },
] as const;

export default function Intro({ namespace }: IntroProps) {
  const { t, i18n } = useTranslation();
  const prices = planPrices(i18n.language);

  return (
    <section className={styles.intro} aria-labelledby={`${namespace}-intro`}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id={`${namespace}-intro`} className={styles.title}>
            {t(`${namespace}.intro.title`)}
          </h2>
          <p className={styles.text}>{t(`${namespace}.intro.text`, { prices })}</p>
        </div>
        <dl className={styles.facts}>
          {FACTS.map(({ id, icon }) => (
            <div key={id} className={styles.fact}>
              <dt>
                <FontAwesomeIcon icon={icon} className={styles.icon} /> {t(`${namespace}.intro.facts.${id}.label`)}
              </dt>
              <dd>{t(`${namespace}.intro.facts.${id}.value`, { prices })}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
