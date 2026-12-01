import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import { CONTACT } from 'config/site';
import { navItems } from 'config/navigation';
import { usePath, useRouter } from 'router/context';
import Link from 'router/Link';
import { whatsappLink } from 'utils/whatsappLink';
import styles from './Footer.module.scss';

export default function Footer() {
  const { t } = useTranslation();
  const { routeId, lang } = useRouter();
  const path = usePath();

  const contactLinks = [
    { href: whatsappLink(t('contact.whatsappDefault')), icon: faWhatsapp, label: 'WhatsApp', external: true },
    { href: `tel:${CONTACT.phone}`, icon: faPhone, label: CONTACT.phoneDisplay, external: false },
    { href: `mailto:${CONTACT.email}`, icon: faEnvelope, label: CONTACT.email, external: false },
    { href: CONTACT.linkedin, icon: faLinkedin, label: 'LinkedIn', external: true },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <Link href={path('home')} className={styles.brand}>
            <img src="/logo-80.webp" alt="" width={40} height={36} loading="lazy" />
            <span>
              The<span className={styles.accent}>DM</span>
            </span>
          </Link>
          <p className={styles.tagline}>{t('footer.tagline')}</p>
          <p className={styles.location}>
            <FontAwesomeIcon icon={faLocationDot} /> {t('footer.location')}
          </p>
        </div>

        <nav aria-label={t('footer.sectionsLabel')}>
          <p className={styles.heading}>{t('footer.sections')}</p>
          <ul className={`${styles.links} ${styles.columns}`}>
            {navItems(routeId, lang).map(({ key, href }) => (
              <li key={key}>
                <Link href={href}>{t(`header.nav.${key}`)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={styles.heading}>{t('footer.contact')}</p>
          <ul className={styles.links}>
            {contactLinks.map(({ href, icon, label, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <FontAwesomeIcon icon={icon} className={styles.icon} /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Dani Domenech · TheDM</p>
        <Link href={path('conditions')} className={styles.conditionsLink}>
          {t('conditions.link')}
        </Link>
      </div>
    </footer>
  );
}
