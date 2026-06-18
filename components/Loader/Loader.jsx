'use client';

import styles from './Loader.module.css';

export default function Loader() {
  return (
    <div className={styles.loader}>

      <div className={styles.content}>

        <h1 className={styles.name}>
          GANESH K
        </h1>

        <p className={styles.role}>
          FULL STACK DEVELOPER
        </p>

        <div className={styles.progressContainer}>
          <div className={styles.progress}></div>
        </div>

      </div>

    </div>
  );
}