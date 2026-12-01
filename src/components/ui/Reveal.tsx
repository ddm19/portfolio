import type { ReactNode } from 'react';
import { m } from 'motion/react';
import type { Variants } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay?: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, ...(delay ? { delay } : {}) },
  }),
};

const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const TAGS = {
  div: m.div,
  ul: m.ul,
  ol: m.ol,
  li: m.li,
  article: m.article,
  aside: m.aside,
  header: m.header,
  dl: m.dl,
} as const;

type Tag = keyof typeof TAGS;

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
}

export function Reveal({ children, className, as = 'div', delay = 0 }: RevealProps) {
  const Component = TAGS[as] as typeof m.div;
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={itemVariants}
      custom={delay}
    >
      {children}
    </Component>
  );
}

export function RevealGroup({ children, className, as = 'div' }: Omit<RevealProps, 'delay'>) {
  const Component = TAGS[as] as typeof m.div;
  return (
    <Component className={className} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={groupVariants}>
      {children}
    </Component>
  );
}

export function RevealItem({ children, className, as = 'div' }: Omit<RevealProps, 'delay'>) {
  const Component = TAGS[as] as typeof m.div;
  return (
    <Component className={className} variants={itemVariants}>
      {children}
    </Component>
  );
}
