import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { CONTACT } from 'config/site';
import { NAV_ITEMS, SECTION_IDS } from 'config/sections';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Header.module.scss';

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href={`#${SECTION_IDS.home}`} className={styles.brand} onClick={() => setOpen(false)}>
          <img src="/logo.svg" alt="" width={36} height={36} />
          <span>
            The<span className={styles.brandAccent}>DM</span>
          </span>
        </a>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label={t('header.navLabel')}>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <a href={`#${SECTION_IDS[item]}`} className={styles.navLink} onClick={() => setOpen(false)}>
                  {t(`header.nav.${item}`)}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
        </nav>

        <div className={styles.actions}>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            <FontAwesomeIcon icon={faWhatsapp} />
            <span className={styles.ctaLabel}>{t('header.cta')}</span>
          </a>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-label={open ? t('header.closeMenu') : t('header.openMenu')}
            onClick={() => setOpen((value) => !value)}
          >
            <FontAwesomeIcon icon={open ? faXmark : faBars} />
          </button>
        </div>
      </div>
    </header>
  );
}
