import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCartShopping, faCode, faFileLines, faWindowMaximize } from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { WEB_MAINTENANCE_PRICE, WEB_PLANS } from 'config/site';
import type { WebPlanId } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import { formatPrice } from 'utils/formatPrice';
import { whatsappLink } from 'utils/whatsappLink';
import Section from 'components/ui/Section';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import styles from './WebServices.module.scss';

const ICONS: Record<WebPlanId, IconDefinition> = {
  landing: faFileLines,
  corporate: faWindowMaximize,
  shop: faCartShopping,
  app: faCode,
};

export default function WebServices() {
  const { t, i18n } = useTranslation();

  return (
    <Section
      id={SECTION_IDS.web}
      layout="split"
      eyebrow={t('web.eyebrow')}
      title={t('web.title')}
      subtitle={t('web.subtitle')}
      aside={
        <p className={styles.note}>
          {t('web.maintenance', { price: formatPrice(WEB_MAINTENANCE_PRICE, i18n.language) })}
          <br />
          {t('pricing.note')}
        </p>
      }
    >
      <RevealGroup as="ul" className={styles.list}>
        {WEB_PLANS.map((plan) => {
          const name = t(`web.items.${plan.id}.name`);
          const features = t(`web.items.${plan.id}.features`, { returnObjects: true }) as string[];
          return (
            <RevealItem as="li" key={plan.id} className={styles.row}>
              <span className={styles.icon}>
                <FontAwesomeIcon icon={ICONS[plan.id]} />
              </span>
              <div className={styles.body}>
                <div className={styles.top}>
                  <h3 className={styles.name}>{name}</h3>
                  <p className={styles.price}>
                    {plan.priceFrom && <span className={styles.affix}>{t('pricing.from')} </span>}
                    <span className={styles.amount}>{formatPrice(plan.price, i18n.language)}</span>
                    {plan.perDay && <span className={styles.affix}>{t('pricing.perDay')}</span>}
                  </p>
                </div>
                <p className={styles.description}>{t(`web.items.${plan.id}.description`)}</p>
                <ul className={styles.features}>
                  {features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(t('pricing.whatsappMessage', { plan: name }))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cta}
                >
                  {t('web.cta')} <FontAwesomeIcon icon={faArrowRight} />
                </a>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
