import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import styles from './Section.module.scss';

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  tone?: 'default' | 'raised';
  layout?: 'stacked' | 'split';
  aside?: ReactNode;
}

export default function Section({ id, eyebrow, title, subtitle, children, tone = 'default', layout = 'stacked', aside }: SectionProps) {
  const header = (
    <Reveal as="header" className={styles.header}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </Reveal>
  );

  return (
    <section id={id} className={`${styles.section} ${tone === 'raised' ? styles.raised : ''}`}>
      {layout === 'split' ? (
        <div className={`${styles.inner} ${styles.split}`}>
          <div className={styles.side}>
            {header}
            {aside}
          </div>
          <div className={styles.content}>{children}</div>
        </div>
      ) : (
        <div className={styles.inner}>
          {header}
          {children}
        </div>
      )}
    </section>
  );
}
