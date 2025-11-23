import React from 'react';
import styles from './MyAC.module.css';
import { photoSets } from '../../data/photoSets.js';

export default function MyAC({ open }){
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>Aircraft I Have Owned</div>
      <div className={styles.grid}>
        {photoSets.myAC.map(p=> (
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
