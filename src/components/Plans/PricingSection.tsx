import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import type { Plan } from 'config/site';
import { formatPrice } from 'utils/formatPrice';
import { whatsappLink } from 'utils/whatsappLink';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import { Reveal, RevealGroup } from 'components/ui/Reveal';
import PlanCard from './PlanCard';
import styles from './Plans.module.scss';

interface PricingSectionProps {
  id: string;
  namespace: 'plans' | 'web';
  plans: Plan<string>[];
  tone?: 'default' | 'raised';
}

export default function PricingSection({ id, namespace, plans, tone }: PricingSectionProps) {
  const { t, i18n } = useTranslation();

  return (
    <Section id={id} tone={tone} eyebrow={t(`${namespace}.eyebrow`)} title={t(`${namespace}.title`)} subtitle={t(`${namespace}.subtitle`)}>
      <RevealGroup className={styles.grid}>
        {plans.map((plan) => {
          const name = t(`${namespace}.items.${plan.id}.name`);
          return (
            <PlanCard
              key={plan.id}
              name={name}
              description={t(`${namespace}.items.${plan.id}.description`)}
              price={plan.price === undefined ? undefined : formatPrice(plan.price, i18n.language)}
              fromLabel={t('pricing.from')}
              quoteLabel={t('pricing.quote')}
              features={t(`${namespace}.items.${plan.id}.features`, { returnObjects: true }) as string[]}
              badge={plan.featured ? t(`${namespace}.featured`) : undefined}
              featured={plan.featured}
              ctaLabel={t('pricing.cta')}
              ctaHref={whatsappLink(t('pricing.whatsappMessage', { plan: name }))}
            />
          );
        })}
      </RevealGroup>

      <Reveal as="aside" className={styles.maintenance}>
        <FontAwesomeIcon icon={faShieldHalved} className={styles.maintenanceIcon} />
        <div className={styles.maintenanceBody}>
          <h3 className={styles.maintenanceTitle}>{t(`${namespace}.maintenance.title`)}</h3>
          <p className={styles.maintenanceText}>{t(`${namespace}.maintenance.description`)}</p>
        </div>
        <ButtonLink href={whatsappLink(t(`${namespace}.maintenance.message`))} variant="secondary" external>
          <FontAwesomeIcon icon={faWhatsapp} /> {t('pricing.maintenanceCta')}
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
