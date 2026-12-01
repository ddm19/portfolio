import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faArrowRight, faCirclePlay, faDiagramProject } from '@fortawesome/free-solid-svg-icons';
import { DEMOS } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import { whatsappLink } from 'utils/whatsappLink';
import ButtonLink from 'components/ui/ButtonLink';
import styles from './Demos.module.scss';

export default function Demos() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.demos} tone="raised" eyebrow={t('demos.eyebrow')} title={t('demos.title')} subtitle={t('demos.subtitle')}>
      <div className={styles.grid}>
        {DEMOS.map((demo, index) => {
          const flow = t(`demos.items.${demo.id}.flow`, { returnObjects: true }) as string[];
          const title = t(`demos.items.${demo.id}.title`);
          return (
            <article key={demo.id} id={`demo-${index + 1}`} className={styles.card}>
              <p className={styles.number}>{t('demos.label', { number: index + 1 })}</p>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.result}>{t(`demos.items.${demo.id}.result`)}</p>
              <ol className={styles.flow}>
                {flow.map((step, stepIndex) => (
                  <li key={step} className={styles.flowStep}>
                    <span>{step}</span>
                    {stepIndex < flow.length - 1 && <FontAwesomeIcon icon={faArrowRight} className={styles.flowArrow} />}
                  </li>
                ))}
              </ol>
              <div className={styles.actions}>
                {demo.videoUrl && (
                  <ButtonLink href={demo.videoUrl} variant="secondary" external>
                    <FontAwesomeIcon icon={faCirclePlay} /> {t('demos.watchVideo')}
                  </ButtonLink>
                )}
                <ButtonLink href={whatsappLink(t('demos.whatsappMessage', { demo: title }))} variant={demo.videoUrl ? 'ghost' : 'secondary'} external>
                  <FontAwesomeIcon icon={faWhatsapp} /> {t('demos.cta')}
                </ButtonLink>
                {demo.templateUrl && (
                  <ButtonLink href={demo.templateUrl} variant="ghost" external>
                    <FontAwesomeIcon icon={faDiagramProject} /> {t('demos.template')}
                  </ButtonLink>
                )}
              </div>
              {!demo.videoUrl && <p className={styles.pending}>{t('demos.videoSoon')}</p>}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
