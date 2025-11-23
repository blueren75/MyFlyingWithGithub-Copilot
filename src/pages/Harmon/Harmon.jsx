import React from 'react';
import styles from './Harmon.module.css';
import { photoSets } from '../../data/photoSets.js';

export default function Harmon({ open }){
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>The Harmon Build</div>
      <div className={styles.grid}>
        {photoSets.harmon.map(p=> (
          <img
            key={p.photo}
            src={p.photo}
            alt={p.displayName }
            className={styles.thumb}
            onClick={()=>open(p.photo, p.displayName)}
          />
        ))}
      </div>
    </div>
  );
}
