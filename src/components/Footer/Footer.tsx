import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { CONTACT } from 'config/site';
import styles from './Footer.module.scss';

const LINKS = [
  { href: CONTACT.whatsapp, icon: faWhatsapp, label: 'WhatsApp', external: true },
  { href: `mailto:${CONTACT.email}`, icon: faEnvelope, label: 'Email', external: false },
  { href: CONTACT.linkedin, icon: faLinkedin, label: 'LinkedIn', external: true },
  { href: CONTACT.github, icon: faGithub, label: 'GitHub', external: true },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.brand}>
            The<span className={styles.accent}>DM</span> · Dani Domenech
          </p>
          <p className={styles.tagline}>{t('footer.tagline')}</p>
        </div>
        <ul className={styles.links}>
          {LINKS.map(({ href, icon, label, external }) => (
            <li key={label}>
              <a href={href} aria-label={label} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <FontAwesomeIcon icon={icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.copy}>© {new Date().getFullYear()} TheDM</p>
    </footer>
  );
}
