import React from 'react';
import styles from './Button.module.css';

export default function Button({children, href, onClick, variant='outline', as='button', ...rest}){
  if(as === 'a'){
    return (
      <a className={styles.button} href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={styles.button} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}