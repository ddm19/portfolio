import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import {
  faBell,
  faCirclePlay,
  faDiagramProject,
  faEnvelope,
  faEnvelopeOpenText,
  faFilePdf,
  faInbox,
  faLayerGroup,
  faTableCells,
  faTriangleExclamation,
  faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { DEMOS } from 'config/site';
import type { DemoId } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import { whatsappLink } from 'utils/whatsappLink';
import styles from './Demos.module.scss';

const FLOW_ICONS: Record<DemoId, IconDefinition[]> = {
  leads: [faInbox, faWandMagicSparkles, faTableCells, faBell],
  documents: [faFilePdf, faWandMagicSparkles, faTableCells, faTriangleExclamation],
  digest: [faLayerGroup, faWandMagicSparkles, faEnvelopeOpenText],
};

const STEP_SECONDS = 1.1;

export default function Demos() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.demos} tone="raised" eyebrow={t('demos.eyebrow')} title={t('demos.title')} subtitle={t('demos.subtitle')}>
      <RevealGroup className={styles.grid}>
        {DEMOS.map((demo, index) => {
          const flow = t(`demos.items.${demo.id}.flow`, { returnObjects: true }) as string[];
          const title = t(`demos.items.${demo.id}.title`);
          const cycle = `${flow.length * STEP_SECONDS}s`;
          return (
            <RevealItem as="article" key={demo.id} className={styles.card}>
              <div id={`demo-${index + 1}`} className={styles.head}>
                <p className={styles.number}>{t('demos.label', { number: index + 1 })}</p>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.result}>{t(`demos.items.${demo.id}.result`)}</p>
              </div>
              <ol className={styles.flow} aria-label={t('demos.flowLabel')}>
                {flow.map((step, stepIndex) => (
                  <li
                    key={step}
                    className={styles.step}
                    style={{ '--delay': `${stepIndex * STEP_SECONDS}s`, '--cycle': cycle } as CSSProperties}
                  >
                    <span className={styles.stepIcon}>
                      <FontAwesomeIcon icon={FLOW_ICONS[demo.id][stepIndex] ?? faEnvelope} />
                    </span>
                    <span className={styles.stepLabel}>{step}</span>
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
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
