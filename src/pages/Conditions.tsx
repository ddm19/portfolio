import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import ButtonLink from 'components/ui/ButtonLink';
import { usePath } from 'router/context';
import styles from './Conditions.module.scss';

export default function Conditions() {
  const { t } = useTranslation();
  const path = usePath();
  const items = t('conditions.items', { returnObjects: true }) as string[];

  return (
    <section className={styles.conditions}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{t('conditions.title')}</h1>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ButtonLink href={path('home')} variant="secondary">
          <FontAwesomeIcon icon={faArrowLeft} /> {t('conditions.back')}
        </ButtonLink>
      </div>
    </section>
  );
}
