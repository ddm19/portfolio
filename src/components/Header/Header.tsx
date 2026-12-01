import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { NAV_ITEMS, SECTION_IDS } from 'config/sections';
import { whatsappLink } from 'utils/whatsappLink';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Header.module.scss';

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href={`#${SECTION_IDS.home}`} className={styles.brand} onClick={() => setOpen(false)}>
          <img src="/logo-80.webp" alt="" width={40} height={36} />
          <span>
            The<span className={styles.brandAccent}>DM</span>
          </span>
        </a>

        <nav id="main-nav" className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label={t('header.navLabel')}>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <a href={`#${SECTION_IDS[item]}`} className={styles.navLink} onClick={() => setOpen(false)}>
                  {t(`header.nav.${item}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <a
            href={whatsappLink(t('contact.whatsappDefault'))}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
            aria-label={t('header.ctaLabel')}
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            <span className={styles.ctaLabel}>{t('header.cta')}</span>
          </a>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="main-nav"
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
