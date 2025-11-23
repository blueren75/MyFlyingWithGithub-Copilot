import React from 'react';
import styles from './MilAC.module.css';
import { photoSets } from '../../data/photoSets.js';

export default function MilAC({ open }){
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>Aircraft I Have Flown</div>
      <div className={styles.grid}>
        {photoSets.milAC.map(p=> (
          <img
            key={p.photo}
            src={p.photo}
            alt={p.displayName || p.photo.split('/').pop().replace(/\.[^.]+$/, '')}
            className={styles.thumb}
            onClick={()=>open(p.photo, p.displayName || p.photo.split('/').pop().replace(/\.[^.]+$/, ''))}
          />
        ))}
      </div>
    </div>
  );
}
