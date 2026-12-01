import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faCheck, faLock } from '@fortawesome/free-solid-svg-icons';
import { PROJECTS } from 'config/projects';
import type { MockupId } from 'config/projects';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import Tilt from 'components/ui/Tilt';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import DocumentsMockup from './mockups/DocumentsMockup';
import LogisticsMockup from './mockups/LogisticsMockup';
import styles from './Projects.module.scss';

const MOCKUPS: Record<MockupId, ComponentType> = {
  documents: DocumentsMockup,
  logistics: LogisticsMockup,
};

export default function Projects() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.projects} tone="raised" eyebrow={t('projects.eyebrow')} title={t('projects.title')} subtitle={t('projects.subtitle')}>
      <RevealGroup className={styles.grid}>
        {PROJECTS.map((project) => {
          const Mockup = project.mockup ? MOCKUPS[project.mockup] : null;
          const features = t(`projects.items.${project.id}.features`, { returnObjects: true }) as string[];
          return (
            <RevealItem as="article" key={project.id} className={styles.card}>
              <Tilt className={styles.media} max={5}>
                {Mockup ? (
                  <Mockup />
                ) : (
                  project.image && <img src={project.image} alt={t(`projects.items.${project.id}.alt`)} loading="lazy" width={640} height={400} />
                )}
                {project.confidential && (
                  <span className={styles.badge}>
                    <FontAwesomeIcon icon={faLock} /> {t('projects.confidential')}
                  </span>
                )}
              </Tilt>
              <div className={styles.body}>
                <p className={styles.kind}>{t(`projects.items.${project.id}.kind`)}</p>
                <h3 className={styles.title}>{t(`projects.items.${project.id}.title`)}</h3>
                <p className={styles.description}>{t(`projects.items.${project.id}.description`)}</p>
                <ul className={styles.features}>
                  {features.map((feature) => (
                    <li key={feature}>
                      <FontAwesomeIcon icon={faCheck} className={styles.check} /> {feature}
                    </li>
                  ))}
                </ul>
                {project.url && (
                  <ButtonLink href={project.url} variant="ghost" external>
                    {t('projects.visit')} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                  </ButtonLink>
                )}
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
      {PROJECTS.some((project) => project.mockup) && <p className={styles.note}>{t('projects.mockupNote')}</p>}
    </Section>
  );
}
