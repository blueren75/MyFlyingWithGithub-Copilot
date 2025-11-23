import React from 'react';
import styles from './Home.module.css';
import { photoSets } from '../../data/photoSets.js';

export default function Home({ open }){
  const photos = photoSets.home;
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>Collegedale International</div>
      {photos[0] ? (
        <img
          className={styles.singleImg}
          src={photos[0].photo}
          alt={photos[0].displayName || photos[0].photo.split('/').pop().replace(/\.[^.]+$/, '')}
          onClick={()=>open(
            photos[0].photo,
            photos[0].displayName || photos[0].photo.split('/').pop().replace(/\.[^.]+$/, '')
          )}
        />
      ) : (
        <p>No home photo found. Add one to public folder.</p>
      )}
    </div>
  );
}
