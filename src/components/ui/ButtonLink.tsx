import type { ReactNode } from 'react';
import Link from 'router/Link';
import styles from './ButtonLink.module.scss';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  external?: boolean;
  block?: boolean;
}

export default function ButtonLink({ href, children, variant = 'primary', external = false, block = false }: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]} ${block ? styles.block : ''}`;

  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
