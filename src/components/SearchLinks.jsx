import React, { useState } from 'react';
import { ExternalLink, Linkedin, Globe } from 'lucide-react';
import { buildLinkedInJobUrl, buildUpworkJobUrl, buildIndeedUrl, buildRemoteOKUrl, buildGoogleJobsUrl } from '../utils/linkBuilder';

export default function SearchLinks({ query, seniority }) {
  const [liOpts, setLiOpts] = useState({ remoteOnly: true, past24h: false, pastWeek: true, seniority: seniority || 'Senior' });
  const [upOpts, setUpOpts] = useState({ jobType: 'all' });

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>Live Job Search Links</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1rem' }}>
        {/* LinkedIn */}
        <div className="card" style={{ borderTop: '4px solid #0a66c2' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#0a66c2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Linkedin size={20} color="#fff" /></div>
            <div><h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>LinkedIn Jobs</h4><span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Corporate & Full-Time</span></div>
          </div>
          <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            <button onClick={() => setLiOpts(p => ({ ...p, remoteOnly: !p.remoteOnly }))} className={`badge ${liOpts.remoteOnly ? 'badge-indigo' : 'badge-purple'}`} style={{ cursor: 'pointer' }}>Remote {liOpts.remoteOnly ? '✓' : ''}</button>
            <button onClick={() => setLiOpts(p => ({ ...p, past24h: !p.past24h, pastWeek: false }))} className={`badge ${liOpts.past24h ? 'badge-emerald' : 'badge-indigo'}`} style={{ cursor: 'pointer' }}>Past 24h {liOpts.past24h ? '✓' : ''}</button>
            <button onClick={() => setLiOpts(p => ({ ...p, pastWeek: !p.pastWeek, past24h: false }))} className={`badge ${liOpts.pastWeek ? 'badge-amber' : 'badge-indigo'}`} style={{ cursor: 'pointer' }}>Past 7 Days {liOpts.pastWeek ? '✓' : ''}</button>
          </div>
          <a href={buildLinkedInJobUrl(query, liOpts)} target="_blank" rel="noopener noreferrer" className="btn btn-linkedin" style={{ width: '100%', padding: '0.7rem', fontSize: '0.9rem' }}><span>Open LinkedIn Jobs</span><ExternalLink size={15} /></a>
        </div>
        {/* Upwork */}
        <div className="card" style={{ borderTop: '4px solid #14a800' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#14a800', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Globe size={20} color="#fff" /></div>
            <div><h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Upwork Jobs</h4><span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Freelance & Contract</span></div>
          </div>
          <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            <button onClick={() => setUpOpts({ jobType: 'all' })} className={`badge ${upOpts.jobType === 'all' ? 'badge-emerald' : 'badge-indigo'}`} style={{ cursor: 'pointer' }}>All {upOpts.jobType === 'all' ? '✓' : ''}</button>
            <button onClick={() => setUpOpts({ jobType: 'hourly' })} className={`badge ${upOpts.jobType === 'hourly' ? 'badge-indigo' : 'badge-purple'}`} style={{ cursor: 'pointer' }}>Hourly {upOpts.jobType === 'hourly' ? '✓' : ''}</button>
            <button onClick={() => setUpOpts({ jobType: 'fixed' })} className={`badge ${upOpts.jobType === 'fixed' ? 'badge-amber' : 'badge-indigo'}`} style={{ cursor: 'pointer' }}>Fixed {upOpts.jobType === 'fixed' ? '✓' : ''}</button>
          </div>
          <a href={buildUpworkJobUrl(query, upOpts)} target="_blank" rel="noopener noreferrer" className="btn btn-upwork" style={{ width: '100%', padding: '0.7rem', fontSize: '0.9rem' }}><span>Open Upwork Jobs</span><ExternalLink size={15} /></a>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <a href={buildIndeedUrl(query, { remoteOnly: liOpts.remoteOnly })} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm"><span>Indeed</span> <ExternalLink size={12} /></a>
        <a href={buildRemoteOKUrl(query)} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm"><span>RemoteOK</span> <ExternalLink size={12} /></a>
        <a href={buildGoogleJobsUrl(query, { remoteOnly: liOpts.remoteOnly })} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm"><span>Google Jobs</span> <ExternalLink size={12} /></a>
      </div>
    </div>
  );
}
