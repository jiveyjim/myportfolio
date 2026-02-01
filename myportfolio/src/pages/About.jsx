import React from 'react';
import Section from '../components/Section';
import ImageFrame from '../components/ImageFrame';

export default function About(){
  return (
    <main style={{paddingTop:80}}>
      <Section id="about-page" title="About me">
        <div className="row">
          <div className="col">
            <p>I’m James — I design and build resilient data-driven systems with a focus on climate and energy applications. I enjoy the interface of product, data, and engineering: turning raw telemetry into reliable insights that stakeholders can act on.</p>

            <h3 style={{marginTop:18}}>Motivation</h3>
            <p>My motivation is to build software that measurably reduces emissions and supports decision-making for sustainability. I like projects where reliability and cost-efficiency are both essential.</p>

            <h3 style={{marginTop:18}}>Tech</h3>
            <div style={{display:'flex', gap:8, flexWrap:'wrap', marginTop:10}}>
              {['React','Node.js','Python','Postgres','Kafka','Docker'].map(t => (
                <span key={t} style={{border:'1px solid rgba(255,255,255,0.04)', padding:'8px 10px', borderRadius:8, color:'var(--muted-text)'}}>{t}</span>
              ))}
            </div>
          </div>

          <div style={{width:360}}>
            <ImageFrame src="/assets/profile.svg" alt="Profile large" size="large" />
          </div>
        </div>
      </Section>
    </main>
  );
}