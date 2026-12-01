import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { ROUTES } from 'router/routes';
import ButtonLink from 'components/ui/ButtonLink';
import { Reveal } from 'components/ui/Reveal';
import styles from './CrossLink.module.scss';

interface CrossLinkProps {
  to: 'automation' | 'web';
}

export default function CrossLink({ to }: CrossLinkProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.cross}>
      <Reveal className={styles.inner}>
        <div>
          <h2 className={styles.title}>{t(`crossLink.${to}.title`)}</h2>
          <p className={styles.text}>{t(`crossLink.${to}.text`)}</p>
        </div>
        <ButtonLink href={ROUTES[to]} variant="secondary">
          {t(`crossLink.${to}.cta`)} <FontAwesomeIcon icon={faArrowRight} />
        </ButtonLink>
      </Reveal>
    </section>
  );
}
