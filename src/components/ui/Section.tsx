import type { ReactNode } from 'react';
import styles from './Section.module.scss';

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  tone?: 'default' | 'raised';
}

export default function Section({ id, eyebrow, title, subtitle, children, tone = 'default' }: SectionProps) {
  return (
    <section id={id} className={`${styles.section} ${tone === 'raised' ? styles.raised : ''}`}>
      <div className={styles.inner}>
        <header className={styles.header}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
