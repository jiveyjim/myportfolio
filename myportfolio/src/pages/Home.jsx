import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import ImageFrame from '../components/ImageFrame';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import '../styles/global.css';

export default function Home(){
  return (
    <main style={{paddingTop:80}}>
      {/* HERO */}
      <Section id="hero" className="section" title="">
        <div className="container" style={{paddingTop:20}}>
          <div className="row" style={{alignItems:'center', gap:40}}>
            <div className="col" style={{flex:1}}>
              <p style={{color:'var(--muted-text)', marginBottom:8}}>Hi, my name is</p>
              <h1 style={{marginBottom:8}}>James Makoriae</h1>
              <p style={{fontSize:18, color:'var(--soft)', marginBottom:18}}>I build impactful, scalable software solutions.</p>
              <div style={{display:'flex', gap:12}}>
                <Button as="a" href="/projects" style={{textDecoration:'none'}}>View my work</Button>
                <a className="outlined" href="/projects">Featured</a>
              </div>
            </div>

            <div style={{width:280, textAlign:'right'}}>
              <ImageFrame src="/assets/profile.svg" alt="Profile" />
            </div>
          </div>
        </div>
      </Section>

      {/* ABOUT (summary) */}
      <Section id="about" title="About">
        <div className="row">
          <div className="col">
            <p>I’m a software engineer focused on building measurable systems and tools that scale. My work spans back-end services, data pipelines, and customer-facing dashboards focused on climate and energy.</p>
            <p style={{marginTop:12}}>I enjoy systems design, building resilient APIs, and pairing ML-driven insights with robust engineering to turn data into action.</p>
            <div style={{marginTop:16}}>
              <a className="outlined" href="/about">More about me →</a>
            </div>
          </div>
          <div style={{width:260}}>
            <ImageFrame src="/assets/profile.svg" alt="Profile" />
          </div>
        </div>
      </Section>

      {/* EXPERIENCE (summary) */}
      <Section id="experience" title="Experience">
        <div className="row">
          <div className="col">
            <h3 style={{marginBottom:8}}>Selected roles</h3>
            <p className="muted">Senior Engineer — GreenTech Inc. (2022 - Present)</p>
            <p className="muted" style={{marginTop:8}}>Platform Engineer — Energy Labs (2019 - 2022)</p>

            <div style={{marginTop:14}}>
              <a className="outlined" href="/experience">See full experience →</a>
            </div>
          </div>
          <div style={{width:260}}>
            {/* optional small visual */}
          </div>
        </div>
      </Section>

      {/* PROJECTS (featured) */}
      <Section id="projects" title="Featured Projects">
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px,1fr))', gap:16}}>
          {projects.slice(0,2).map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
        <div style={{marginTop:18}}>
          <a className="outlined" href="/projects">View all projects →</a>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact">
        <div style={{display:'flex', alignItems:'center', gap:20}}>
          <div style={{flex:1}}>
            <p style={{marginBottom:12}}>I'm open to collaboration, contract work, or full-time opportunities.</p>
            <a className="outlined" href="/contact">Get in touch</a>
          </div>
        </div>
      </Section>
    </main>
  );
}