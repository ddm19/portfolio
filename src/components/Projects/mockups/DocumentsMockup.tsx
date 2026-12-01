import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComments, faFileExcel, faFileImage, faFileLines, faFilePdf, faFolder, faFolderOpen, faMagnifyingGlass, faUserLock } from '@fortawesome/free-solid-svg-icons';
import styles from './Mockups.module.scss';

const FOLDERS = [70, 55, 82, 48, 64];
const FILES = [faFilePdf, faFileLines, faFileExcel, faFilePdf, faFileImage, faFileLines];

export default function DocumentsMockup() {
  return (
    <div className={styles.window} aria-hidden="true">
      <div className={styles.bar}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.search}>
          <FontAwesomeIcon icon={faMagnifyingGlass} />
          <span className={styles.blur} style={{ width: '45%' }} />
        </span>
        <FontAwesomeIcon icon={faUserLock} className={styles.barIcon} />
      </div>
      <div className={styles.docs}>
        <aside className={styles.sidebar}>
          {FOLDERS.map((width, index) => (
            <span key={index} className={`${styles.folder} ${index === 1 ? styles.folderActive : ''}`}>
              <FontAwesomeIcon icon={index === 1 ? faFolderOpen : faFolder} />
              <span className={styles.blur} style={{ width: `${width}%` }} />
            </span>
          ))}
        </aside>
        <div className={styles.files}>
          <span className={`${styles.blur} ${styles.crumb}`} />
          <div className={styles.fileGrid}>
            {FILES.map((icon, index) => (
              <span key={index} className={styles.file}>
                <FontAwesomeIcon icon={icon} className={styles.fileIcon} />
                <span className={styles.blur} style={{ width: `${60 + ((index * 13) % 30)}%` }} />
              </span>
            ))}
          </div>
        </div>
        <div className={styles.chat}>
          <span className={styles.chatHead}>
            <FontAwesomeIcon icon={faComments} />
            <span className={styles.blur} style={{ width: '50%' }} />
          </span>
          <span className={`${styles.bubble} ${styles.bubbleIn}`}>
            <span className={styles.blur} />
            <span className={styles.blur} style={{ width: '60%' }} />
          </span>
          <span className={`${styles.bubble} ${styles.bubbleOut}`}>
            <span className={styles.blur} />
          </span>
          <span className={`${styles.bubble} ${styles.bubbleIn}`}>
            <span className={styles.blur} style={{ width: '75%' }} />
          </span>
        </div>
      </div>
    </div>
  );
}
