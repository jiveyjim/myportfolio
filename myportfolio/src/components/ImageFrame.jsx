import React from 'react';
import styles from './ImageFrame.module.css';

/* Simple framed image with subtle hover lift */
export default function ImageFrame({src, alt, size='medium'}){
  return (
    <div className={styles.frame} data-size={size}>
      <img src={src} alt={alt} className={styles.img} />
    </div>
  );
}