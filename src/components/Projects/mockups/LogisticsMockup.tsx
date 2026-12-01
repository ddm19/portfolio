import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBoxOpen, faCheck, faLocationDot, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import styles from './Mockups.module.scss';

const ROWS = ['done', 'route', 'done', 'pending', 'route'] as const;

export default function LogisticsMockup() {
  return (
    <div className={styles.logistics} aria-hidden="true">
      <div className={`${styles.window} ${styles.dashboard}`}>
        <div className={styles.bar}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <FontAwesomeIcon icon={faTruckFast} className={styles.barIcon} />
        </div>
        <div className={styles.table}>
          {ROWS.map((status, index) => (
            <span key={index} className={styles.tableRow}>
              <FontAwesomeIcon icon={faBoxOpen} className={styles.rowIcon} />
              <span className={styles.blur} style={{ width: `${55 + ((index * 17) % 35)}%` }} />
              <span className={`${styles.chip} ${styles[status]}`} />
            </span>
          ))}
        </div>
      </div>
      <div className={styles.phone}>
        <span className={styles.notch} />
        <span className={styles.delivery}>
          <FontAwesomeIcon icon={faLocationDot} className={styles.rowIcon} />
          <span className={styles.blur} />
        </span>
        <span className={`${styles.blur} ${styles.short}`} />
        <span className={styles.signature}>
          <svg viewBox="0 0 120 40">
            <path d="M6 28c8-14 14-20 18-12s-6 14 2 10 10-18 16-14-2 16 6 12 8-10 14-8 4 8 10 6 10-6 18-6 12 2 18 0" />
          </svg>
        </span>
        <span className={styles.sign}>
          <FontAwesomeIcon icon={faCheck} />
        </span>
      </div>
    </div>
  );
}
