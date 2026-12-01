import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { CONTACT } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import styles from './About.module.scss';

const STATS = ['since', 'projects', 'direct'] as const;

export default function About() {
  const { t } = useTranslation();
  const paragraphs = t('about.paragraphs', { returnObjects: true }) as string[];

  return (
    <Section id={SECTION_IDS.about} eyebrow={t('about.eyebrow')} title={t('about.title')}>
      <div className={styles.layout}>
        <img src="/logo_engineer.webp" alt={t('about.imageAlt')} className={styles.image} width={260} height={260} loading="lazy" />
        <div className={styles.copy}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className={styles.links}>
            <ButtonLink href={CONTACT.linkedin} variant="secondary" external>
              <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
            </ButtonLink>
            <ButtonLink href={CONTACT.github} variant="secondary" external>
              <FontAwesomeIcon icon={faGithub} /> GitHub
            </ButtonLink>
          </div>
        </div>
      </div>
      <dl className={styles.stats}>
        {STATS.map((stat) => (
          <div key={stat} className={styles.stat}>
            <dt className={styles.statValue}>{t(`about.stats.${stat}.value`)}</dt>
            <dd className={styles.statLabel}>{t(`about.stats.${stat}.label`)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
