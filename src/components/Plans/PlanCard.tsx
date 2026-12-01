import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import ButtonLink from 'components/ui/ButtonLink';
import { RevealItem } from 'components/ui/Reveal';
import styles from './PlanCard.module.scss';

interface PlanCardProps {
  name: string;
  description: string;
  price?: string;
  fromLabel: string;
  quoteLabel: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
  featured?: boolean;
}

export default function PlanCard({
  name,
  description,
  price,
  fromLabel,
  quoteLabel,
  features,
  ctaLabel,
  ctaHref,
  badge,
  featured = false,
}: PlanCardProps) {
  return (
    <RevealItem as="article" className={`${styles.card} ${featured ? styles.featured : ''}`}>
      {badge && <span className={styles.badge}>{badge}</span>}
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.description}>{description}</p>
      {price ? (
        <p className={styles.price}>
          <span className={styles.from}>{fromLabel}</span>
          <span className={styles.amount}>{price}</span>
        </p>
      ) : (
        <p className={`${styles.price} ${styles.quote}`}>{quoteLabel}</p>
      )}
      <ul className={styles.features}>
        {features.map((feature) => (
          <li key={feature}>
            <FontAwesomeIcon icon={faCheck} className={styles.check} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <ButtonLink href={ctaHref} variant={featured ? 'primary' : 'secondary'} external block>
        {ctaLabel}
      </ButtonLink>
    </RevealItem>
  );
}
