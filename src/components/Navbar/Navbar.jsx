import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';

const LINKS = [
  { path: '/', label: 'Home' },
  { path: '/my-ac', label: 'My AC' },
  { path: '/af-ac', label: 'AF AC' },
  { path: '/harmon', label: 'Harmon' }
];

export default function Navbar({ activePath }){
  const navigate = useNavigate();
  return (
    <nav className={styles.bar}>
      <img src="/airplane.png" alt="logo" className={styles.logo} />
      <div className={styles.spacer}></div>
      <div className={styles.links}>
        {LINKS.map(l=> (
          <button key={l.path} className={activePath===l.path? `${styles.button} ${styles.active}`: styles.button} onClick={()=>navigate(l.path)}>{l.label}</button>
        ))}
      </div>
    </nav>
  );
}
