import React from 'react';
import styles from './Timeline.module.css';

/* timelineEntries: [{date:'2021 - 2023', title:'Senior Eng', org:'Acme', desc:'...'}] */
export default function Timeline({entries}){
  return (
    <div className={styles.timeline}>
      {entries.map((e,i)=>(
        <div className={styles.entry} key={i}>
          <div className={styles.dot} />
          <div className={styles.body}>
            <div className={styles.meta}><strong>{e.title}</strong> • <span className={styles.org}>{e.org}</span></div>
            <div className={styles.date}>{e.date}</div>
            <p className={styles.desc}>{e.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}