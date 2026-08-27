import React from 'react';
import { Download, Sparkles } from 'lucide-react';

export default function LivePreviewSheet({ profile, activeQuery }) {
  if (!profile) {
    return (
      <aside className="live-preview-panel">
        <div className="paper-preview" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>Upload a CV to see the live profile preview</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="live-preview-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Sparkles size={16} color="var(--primary)" /> Live Preview
        </span>
        <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
          <Download size={14} /> Download PDF
        </button>
      </div>

      <div className="paper-preview">
        <div style={{ borderBottom: '2px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)' }}>{profile.candidateName}</h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--primary-hover)', fontWeight: 700, marginTop: '0.15rem' }}>{profile.primaryRole} ({profile.seniority})</p>
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {profile.email && <span>{profile.email}</span>}
            {profile.location && <span>{profile.location}</span>}
          </div>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary-text)', marginBottom: '0.4rem' }}>Executive Summary</h4>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: '1.5' }}>{profile.summary}</p>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary-text)', marginBottom: '0.5rem' }}>Core Skills ({profile.skills.length})</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {profile.skills.map((skill, idx) => (
              <span key={idx} style={{ background: 'var(--bg-subtle)', color: 'var(--text-main)', padding: '0.2rem 0.55rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, border: '1px solid var(--border-color)' }}>{skill}</span>
            ))}
          </div>
        </div>

        {profile.experience?.length > 0 && (
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary-text)', marginBottom: '0.5rem' }}>Work Experience</h4>
            {profile.experience.map((exp, idx) => (
              <div key={idx} style={{ marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{exp.title}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>{exp.period}</span>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--primary-hover)', fontWeight: 600, marginBottom: '0.25rem' }}>{exp.company}</p>
                {exp.highlights?.map((h, hi) => (
                  <p key={hi} style={{ fontSize: '0.78rem', color: 'var(--text-muted)', paddingLeft: '0.75rem', position: 'relative', marginBottom: '0.15rem', lineHeight: '1.4' }}>
                    <span style={{ position: 'absolute', left: 0 }}>•</span> {h}
                  </p>
                ))}
              </div>
            ))}
          </div>
        )}

        {profile.education?.length > 0 && (
          <div style={{ marginBottom: '1.25rem' }}>
            <h4 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary-text)', marginBottom: '0.4rem' }}>Education</h4>
            {profile.education.map((edu, idx) => (
              <div key={idx} style={{ marginBottom: '0.35rem' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-main)' }}>{edu.degree}</span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{edu.school} {edu.year ? `(${edu.year})` : ''}</p>
              </div>
            ))}
          </div>
        )}

        {activeQuery && (
          <div style={{ background: 'var(--bg-subtle)', padding: '0.75rem', borderRadius: '8px', border: '1px dashed var(--border-hover)' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>OPTIMIZED SEARCH QUERY</span>
            <code style={{ fontSize: '0.78rem', color: 'var(--primary-text)', wordBreak: 'break-all', fontWeight: 600 }}>{activeQuery}</code>
          </div>
        )}
      </div>
    </aside>
  );
}
