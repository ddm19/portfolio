import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { navItems } from 'config/navigation';
import { usePath, useRouter } from 'router/context';
import Link from 'router/Link';
import { whatsappLink } from 'utils/whatsappLink';
import LanguageSwitcher from './LanguageSwitcher';
import LanguageHint from './LanguageHint';
import styles from './Header.module.scss';

export default function Header() {
  const { t } = useTranslation();
  const { routeId, lang } = useRouter();
  const path = usePath();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      {open && <div className={styles.backdrop} aria-hidden="true" onClick={() => setOpen(false)} />}
      <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <Link href={path('home')} className={styles.brand} aria-label={t('header.home')} onClick={() => setOpen(false)}>
            <img src="/logo-80.webp" alt="" width={40} height={36} />
            <span className={styles.brandText}>
              <span>
                The<span className={styles.brandAccent}>DM</span>
              </span>
              <span className={styles.brandName}>Dani Domenech</span>
            </span>
          </Link>

          <nav id="main-nav" className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label={t('header.navLabel')}>
            <ul className={styles.navList}>
              {navItems(routeId, lang).map(({ key, href, route }) => (
                <li key={key}>
                  <Link
                    href={href}
                    className={`${styles.navLink} ${route === routeId ? styles.navActive : ''}`}
                    aria-current={route === routeId ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {t(`header.nav.${key}`)}
                  </Link>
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
        <LanguageHint />
      </header>
    </>
  );
}
