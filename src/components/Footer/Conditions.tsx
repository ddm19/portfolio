import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import styles from './Footer.module.scss';

export default function Conditions() {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const items = t('conditions.items', { returnObjects: true }) as string[];

  return (
    <>
      <button type="button" className={styles.conditionsLink} aria-haspopup="dialog" onClick={() => dialogRef.current?.showModal()}>
        {t('conditions.link')}
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="conditions-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.dialogBody}>
          <div className={styles.dialogHead}>
            <h2 id="conditions-title">{t('conditions.title')}</h2>
            <button type="button" className={styles.dialogClose} aria-label={t('conditions.close')} onClick={() => dialogRef.current?.close()}>
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
