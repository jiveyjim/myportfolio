import React from 'react';
import styles from './ProjectCard.module.css';

export default function ProjectCard({project}){
  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <h3>{project.title}</h3>
        <p className={styles.blurb}>{project.blurb}</p>
      </div>
      <div className={styles.footer}>
        <div className={styles.tech}>
          {project.tech.map(t=> <span key={t} className={styles.techItem}>{t}</span>)}
        </div>
        <div className={styles.actions}>
          <a className={styles.link} href={project.repo} target="_blank" rel="noreferrer">GitHub</a>
          <a className={styles.link} href={`/projects#${project.id}`}>Details</a>
        </div>
      </div>
    </article>
  );
}