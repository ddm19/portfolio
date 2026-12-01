import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { AUTOMATION_PLANS, MAINTENANCE_PRICE } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import { formatPrice } from 'utils/formatPrice';
import { whatsappLink } from 'utils/whatsappLink';
import Section from 'components/ui/Section';
import { Reveal, RevealGroup } from 'components/ui/Reveal';
import PlanCard from './PlanCard';
import styles from './Plans.module.scss';

export default function Plans() {
  const { t, i18n } = useTranslation();

  return (
    <Section id={SECTION_IDS.plans} eyebrow={t('plans.eyebrow')} title={t('plans.title')} subtitle={t('plans.subtitle')}>
      <RevealGroup className={styles.grid}>
        {AUTOMATION_PLANS.map((plan) => {
          const name = t(`plans.items.${plan.id}.name`);
          return (
            <PlanCard
              key={plan.id}
              name={name}
              description={t(`plans.items.${plan.id}.description`)}
              price={formatPrice(plan.price, i18n.language)}
              pricePrefix={plan.priceFrom ? t('pricing.from') : undefined}
              priceSuffix={plan.perDay ? t('pricing.perDay') : undefined}
              features={t(`plans.items.${plan.id}.features`, { returnObjects: true }) as string[]}
              badge={plan.featured ? t('plans.featured') : undefined}
              featured={plan.featured}
              ctaLabel={t('plans.cta')}
              ctaHref={whatsappLink(t('pricing.whatsappMessage', { plan: name }))}
            />
          );
        })}
      </RevealGroup>

      <Reveal as="aside" className={styles.maintenance}>
        <FontAwesomeIcon icon={faShieldHalved} className={styles.maintenanceIcon} />
        <div>
          <h3 className={styles.maintenanceTitle}>
            {t('plans.maintenance.title', { price: formatPrice(MAINTENANCE_PRICE, i18n.language) })}
          </h3>
          <p className={styles.maintenanceText}>{t('plans.maintenance.description')}</p>
        </div>
      </Reveal>

      <p className={styles.note}>{t('pricing.note')}</p>
    </Section>
  );
}
