import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faArrowUpRightFromSquare, faLock } from '@fortawesome/free-solid-svg-icons';
import { CONTACT } from 'config/site';
import { PROJECTS } from 'config/projects';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import styles from './Projects.module.scss';

export default function Projects() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.projects} tone="raised" eyebrow={t('projects.eyebrow')} title={t('projects.title')} subtitle={t('projects.subtitle')}>
      <div className={styles.grid}>
        {PROJECTS.map((project) => {
          const tags = project.confidential
            ? (t(`projects.items.${project.id}.features`, { returnObjects: true }) as string[])
            : project.stack ?? [];
          return (
            <article key={project.id} className={styles.card}>
              <div className={styles.media}>
                <img src={project.image} alt={t(`projects.items.${project.id}.alt`)} loading="lazy" width={640} height={360} />
                {project.confidential && (
                  <span className={styles.badge}>
                    <FontAwesomeIcon icon={faLock} /> {t('projects.confidential')}
                  </span>
                )}
              </div>
              <div className={styles.body}>
                <h3 className={styles.title}>{t(`projects.items.${project.id}.title`)}</h3>
                <p className={styles.description}>{t(`projects.items.${project.id}.description`)}</p>
                <ul className={styles.tags}>
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {(project.demoUrl || project.codeUrl) && (
                  <div className={styles.links}>
                    {project.demoUrl && (
                      <ButtonLink href={project.demoUrl} variant="ghost" external>
                        {t('projects.visit')} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                      </ButtonLink>
                    )}
                    {project.codeUrl && (
                      <ButtonLink href={project.codeUrl} variant="ghost" external>
                        <FontAwesomeIcon icon={faGithub} /> {t('projects.code')}
                      </ButtonLink>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className={styles.more}>
        <ButtonLink href={CONTACT.github} variant="secondary" external>
          <FontAwesomeIcon icon={faGithub} /> {t('projects.more')}
        </ButtonLink>
      </p>
    </Section>
  );
}
