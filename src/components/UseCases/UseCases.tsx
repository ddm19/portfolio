import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuilding, faBriefcase, faStethoscope, faStore, faUtensils } from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import styles from './UseCases.module.scss';

const SECTORS: { id: string; icon: IconDefinition }[] = [
  { id: 'realEstate', icon: faBuilding },
  { id: 'clinics', icon: faStethoscope },
  { id: 'offices', icon: faBriefcase },
  { id: 'shops', icon: faStore },
  { id: 'hospitality', icon: faUtensils },
];

interface UseCasesProps {
  variant: 'automation' | 'web';
}

export default function UseCases({ variant }: UseCasesProps) {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.useCases} eyebrow={t('useCases.eyebrow')} title={t(`useCases.${variant}.title`)} subtitle={t(`useCases.${variant}.subtitle`)}>
      <RevealGroup as="ul" className={styles.grid}>
        {SECTORS.map(({ id, icon }) => (
          <RevealItem as="li" key={id} className={styles.card}>
            <span className={styles.icon}>
              <FontAwesomeIcon icon={icon} />
            </span>
            <h3 className={styles.sector}>{t(`useCases.sectors.${id}`)}</h3>
            <p className={styles.text}>{t(`useCases.${variant}.items.${id}`)}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
