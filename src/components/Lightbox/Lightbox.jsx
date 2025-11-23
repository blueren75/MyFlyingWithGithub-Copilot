import React from 'react';
import styles from './Lightbox.module.css';
export default function Lightbox({ photo, displayName, onClose }){
  return (
    <div className={styles.overlay} onClick={onClose}>
      <button className={styles.close} onClick={onClose}>Return</button>
      <div className={styles.panel} onClick={e=>e.stopPropagation()}>
        <img
          src={photo}
          alt={displayName}
          className={styles.img}
          onClick={onClose}
          role="button"
          aria-label="Close expanded photo"
        />
        <div className={styles.name}>{displayName}</div>
      </div>
    </div>
  );
}
