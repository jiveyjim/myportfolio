import React from 'react';
import Section from '../components/Section';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

export default function Projects(){
  return (
    <main style={{paddingTop:80}}>
      <Section title="Projects">
        <p style={{marginBottom:18}}>A deeper look at selected projects. Click the GitHub button to view repos.</p>

        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px,1fr))', gap:16}}>
          {projects.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>

        <div style={{marginTop:28}}>
          <p style={{color:'var(--muted-text)'}}>* Project descriptions emphasize technical choices and measurable outcomes. Replace these with your full write-ups.</p>
        </div>
      </Section>
    </main>
  );
}