import React from 'react';
import Section from '../components/Section';

export default function Contact(){
  return (
    <main style={{paddingTop:80}}>
      <Section title="Contact">
        <p>I’m currently available for new roles and collaborations. Reach out and I’ll reply within a few business days.</p>

        <div style={{display:'flex', gap:12, marginTop:14}}>
          <a className="outlined" href="mailto:youremail@example.com">Email</a>
          <a className="outlined" href="https://github.com/yourname" target="_blank" rel="noreferrer">GitHub</a>
          <a className="outlined" href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </Section>
    </main>
  );
}