import type { ReactNode } from 'react';
import styles from './ButtonLink.module.scss';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  external?: boolean;
  block?: boolean;
}

export default function ButtonLink({ href, children, variant = 'primary', external = false, block = false }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]} ${block ? styles.block : ''}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
