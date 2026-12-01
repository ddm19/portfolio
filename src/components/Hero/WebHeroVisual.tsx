import { useTranslation } from 'react-i18next';
import { m } from 'motion/react';
import type { Variants } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBagShopping, faCartShopping, faCheck, faHeadphones, faLock, faMugHot, faShirt } from '@fortawesome/free-solid-svg-icons';
import styles from './WebHeroVisual.module.scss';

const PRODUCTS = [faMugHot, faShirt, faHeadphones];
const ORDERS = [62, 48, 70];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const block: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function WebHeroVisual() {
  const { t } = useTranslation();

  return (
    <div className={styles.scene}>
      <m.div className={styles.browser} initial="hidden" animate="visible" variants={container}>
        <div className={styles.bar}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.url}>
            <FontAwesomeIcon icon={faLock} /> tunegocio.es
          </span>
          <span className={styles.live}>
            <span className={styles.liveDot} />
            {t('webHero.visual.live')}
          </span>
        </div>

        <div className={styles.page}>
          <m.div className={styles.nav} variants={block}>
            <span className={styles.logo} />
            <span className={styles.links}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.cart}>
              <FontAwesomeIcon icon={faCartShopping} />
              <span className={styles.badge}>1</span>
            </span>
          </m.div>

          <m.div className={styles.banner} variants={block}>
            <span className={styles.headline} />
            <span className={`${styles.headline} ${styles.short}`} />
            <span className={styles.lead} />
            <span className={styles.button}>
              <FontAwesomeIcon icon={faBagShopping} />
            </span>
          </m.div>

          <div className={styles.products}>
            {PRODUCTS.map((icon, index) => (
              <m.div key={index} className={styles.product} variants={block}>
                <span className={styles.thumb}>
                  <FontAwesomeIcon icon={icon} />
                </span>
                <span className={styles.line} />
                <span className={`${styles.line} ${styles.price}`} />
                <span className={`${styles.add} ${index === 1 ? styles.addTarget : ''}`}>{t('webHero.visual.add')}</span>
              </m.div>
            ))}
          </div>
        </div>

        <svg className={styles.cursor} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 2l16 9.5-7 1.6-3.6 6.9z" />
        </svg>

        <div className={styles.toast}>
          <FontAwesomeIcon icon={faCheck} className={styles.toastIcon} />
          {t('webHero.visual.order')}
        </div>
      </m.div>

      <m.div
        className={styles.phone}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
      >
        <span className={styles.notch} />
        <p className={styles.phoneTitle}>{t('webHero.visual.orders')}</p>
        <div className={styles.orders}>
          <div className={`${styles.order} ${styles.orderNew}`}>
            <span className={styles.orderDot} />
            <span className={styles.line} />
            <span className={styles.chip}>{t('webHero.visual.new')}</span>
          </div>
          {ORDERS.map((width, index) => (
            <div key={index} className={styles.order}>
              <span className={styles.orderDot} />
              <span className={styles.line} style={{ width: `${width}%` }} />
            </div>
          ))}
        </div>
      </m.div>
    </div>
  );
}
