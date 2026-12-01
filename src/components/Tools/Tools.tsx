import { useTranslation } from 'react-i18next';
import { TOOLS } from 'config/tools';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import styles from './Tools.module.scss';

export default function Tools() {
  const { t } = useTranslation();

  return (
    <section className={styles.tools} aria-labelledby="tools-title">
      <div className={styles.inner}>
        <h2 id="tools-title" className={styles.title}>
          {t('tools.title')}
        </h2>
        <RevealGroup as="ul" className={styles.list}>
          {TOOLS.map((tool) => (
            <RevealItem as="li" key={tool.name} className={styles.item}>
              <svg viewBox="0 0 24 24" className={styles.logo} aria-hidden="true">
                <path d={tool.path} />
              </svg>
              <span>{tool.name}</span>
            </RevealItem>
          ))}
        </RevealGroup>
        <p className={styles.note}>{t('tools.note')}</p>
      </div>
    </section>
  );
}
