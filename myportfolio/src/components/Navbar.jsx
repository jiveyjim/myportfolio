import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';
import Button from './Button';

export default function Navbar(){
  const [open, setOpen] = useState(false);

  useEffect(()=>{
    // Prevent body scroll when mobile menu is open
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.inner + ' container'}>
        <Link to="/" className={styles.brand}>
          <span className={styles.logo}>JM</span>
          <span className={styles.name}>James Makoriae</span>
        </Link>

        <nav className={styles.desktopNav}>
          <NavLink to="/" className={({isActive})=> isActive ? styles.active : ''}>Home</NavLink>
          <NavLink to="/about" className={({isActive})=> isActive ? styles.active : ''}>About</NavLink>
          <NavLink to="/experience" className={({isActive})=> isActive ? styles.active : ''}>Experience</NavLink>
          <NavLink to="/projects" className={({isActive})=> isActive ? styles.active : ''}>Projects</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive ? styles.active : ''}>Contact</NavLink>
        </nav>

        <div className={styles.actions}>
          <a className={styles.resume} href="/assets/resume.pdf" download onClick={() => {
            // No-op: anchor download handles it. Keep for analytics hooks.
            console.log('Resume download triggered');
          }}>Resume</a>

          <button className={styles.burger} aria-label="Menu" onClick={() => setOpen(v=>!v)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.aside
            className={styles.mobileMenu}
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
          >
            <motion.div className={styles.mobileInner} initial={{ x: '20%' }} animate={{ x:0 }} exit={{ x: '20%' }} transition={{ type:'spring', stiffness:300 }}>
              <nav className={styles.mobileNav}>
                <NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink>
                <NavLink to="/about" onClick={()=>setOpen(false)}>About</NavLink>
                <NavLink to="/experience" onClick={()=>setOpen(false)}>Experience</NavLink>
                <NavLink to="/projects" onClick={()=>setOpen(false)}>Projects</NavLink>
                <NavLink to="/contact" onClick={()=>setOpen(false)}>Contact</NavLink>
              </nav>
              <div style={{marginTop:20}}>
                <a className={styles.resumeMobile} href="/assets/resume.pdf" download onClick={()=>setOpen(false)}>Download Resume</a>
              </div>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
}