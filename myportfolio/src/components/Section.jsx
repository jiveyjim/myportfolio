import React from 'react';
import styles from './Section.module.css';

export default function Section({id, title, children, className}) {
  return (
    <section id={id} className={`${styles.section} ${className || ''}`}>
      <div className="container">
        {title && <h2>{title}</h2>}
        <div>{children}</div>
      </div>
    </section>
  );
}