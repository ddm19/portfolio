import { useTranslation } from 'react-i18next';
import { WEB_MAINTENANCE_PRICE, WEB_PLANS } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import { formatPrice } from 'utils/formatPrice';
import { whatsappLink } from 'utils/whatsappLink';
import Section from 'components/ui/Section';
import PlanCard from 'components/Plans/PlanCard';
import styles from './WebServices.module.scss';

export default function WebServices() {
  const { t, i18n } = useTranslation();

  return (
    <Section id={SECTION_IDS.web} eyebrow={t('web.eyebrow')} title={t('web.title')} subtitle={t('web.subtitle')}>
      <div className={styles.grid}>
        {WEB_PLANS.map((plan) => {
          const name = t(`web.items.${plan.id}.name`);
          return (
            <PlanCard
              key={plan.id}
              name={name}
              description={t(`web.items.${plan.id}.description`)}
              price={formatPrice(plan.price, i18n.language)}
              pricePrefix={plan.priceFrom ? t('pricing.from') : undefined}
              priceSuffix={plan.perDay ? t('pricing.perDay') : undefined}
              features={t(`web.items.${plan.id}.features`, { returnObjects: true }) as string[]}
              ctaLabel={t('web.cta')}
              ctaHref={whatsappLink(t('pricing.whatsappMessage', { plan: name }))}
            />
          );
        })}
      </div>
      <p className={styles.note}>
        {t('web.maintenance', { price: formatPrice(WEB_MAINTENANCE_PRICE, i18n.language) })} · {t('pricing.note')}
      </p>
    </Section>
  );
}
