import React, { useState } from 'react';
import { Search, Copy, Check, Sparkles } from 'lucide-react';

export default function KeywordGenerator({ profile, onQueryChange, currentQuery }) {
  const [copied, setCopied] = useState(false);
  const [activeMode, setActiveMode] = useState('standard');

  const primaryQuery = `${profile.primaryRole} ${profile.skills.slice(0, 3).join(' ')}`;
  const booleanQuery = `${profile.primaryRole} AND (${profile.skills.slice(0, 3).join(' OR ')}) AND Remote`;
  const upworkQuery = `${profile.skills.slice(0, 4).join(' ')} development`;

  const handleSelectMode = (mode, q) => { setActiveMode(mode); onQueryChange(q); };
  const copyToClipboard = () => { navigator.clipboard.writeText(currentQuery); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <div className="card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Sparkles size={16} color="var(--primary)" /> Search Query Generator
        </h3>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {[['standard', primaryQuery, 'Standard'], ['boolean', booleanQuery, 'Boolean'], ['upwork', upworkQuery, 'Upwork Gig']].map(([mode, q, label]) => (
            <button key={mode} onClick={() => handleSelectMode(mode, q)} style={{ padding: '0.3rem 0.65rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: activeMode === mode ? 'var(--primary-light)' : 'transparent', color: activeMode === mode ? 'var(--primary)' : 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}>{label}</button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input type="text" className="input-field" style={{ paddingLeft: '2.5rem' }} value={currentQuery} onChange={(e) => onQueryChange(e.target.value)} />
        </div>
        <button className="btn btn-secondary btn-sm" onClick={copyToClipboard} style={{ padding: '0.6rem 1rem' }}>
          {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
}
