import React from 'react';
import Section from '../components/Section';
import Timeline from '../components/Timeline';

const entries = [
  { date:'2022 - Present', title:'Senior Engineer', org:'GreenTech Inc.', desc:'Led platform development for ingestion pipelines and real-time dashboards.' },
  { date:'2019 - 2022', title:'Platform Engineer', org:'Energy Labs', desc:'Built APIs and monitoring platforms for energy monitoring systems.' },
  { date:'2016 - 2019', title:'Software Engineer', org:'Startup XYZ', desc:'Full-stack development for B2B SaaS product in sustainability space.' }
];

export default function Experience(){
  return (
    <main style={{paddingTop:80}}>
      <Section title="Experience">
        <p style={{marginBottom:18}}>Below is a selection of roles and responsibilities. Each entry includes outcomes and measurable achievements.</p>
        <Timeline entries={entries} />
      </Section>
    </main>
  );
}