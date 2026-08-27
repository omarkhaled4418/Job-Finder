import React from 'react';
import { UploadCloud, User, Award, Key, ExternalLink, Sparkles, Briefcase } from 'lucide-react';

export default function SidebarNav({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'jobs', label: 'Top 20 Jobs', icon: Briefcase },
    { id: 'upload', label: 'Upload & Extract', icon: UploadCloud },
    { id: 'profile', label: 'Candidate Profile', icon: User },
    { id: 'skills', label: 'Skills Taxonomy', icon: Award },
    { id: 'keywords', label: 'Search Query', icon: Key },
    { id: 'links', label: 'Live Search Links', icon: ExternalLink }
  ];

  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Sparkles size={18} color="#fff" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }}>JobSphere <span className="gradient-text">AI</span></h2>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Groq AI CV Analyzer</span>
        </div>
      </div>

      <div className="card" style={{ padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`nav-pill ${isActive ? 'active' : ''}`}>
              <Icon size={18} color={isActive ? '#4f46e5' : '#64748b'} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15) 0%, rgba(99, 102, 241, 0.15) 100%)', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#c084fc', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.35rem' }}>
          <Sparkles size={16} /> Beat the ATS
        </div>
        <p style={{ fontSize: '0.8rem', color: '#d8b4fe', marginBottom: '0.85rem', lineHeight: '1.4' }}>
          AI-tailor your CV skills to match LinkedIn & Upwork job listings instantly.
        </p>
        <button className="btn btn-primary btn-sm" style={{ width: '100%', background: '#7c3aed' }} onClick={() => setActiveTab('upload')}>
          Optimize with AI
        </button>
      </div>
    </aside>
  );
}
