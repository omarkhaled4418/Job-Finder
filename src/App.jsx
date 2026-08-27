import React, { useState } from 'react';
import LivePreviewSheet from './components/LivePreviewSheet';
import CVUploader from './components/CVUploader';
import AIProfile from './components/AIProfile';
import KeywordGenerator from './components/KeywordGenerator';
import SearchLinks from './components/SearchLinks';
import JobsDashboard from './components/JobsDashboard';
import { analyzeWithGroq } from './utils/groqService';
import { RotateCcw, AlertCircle } from 'lucide-react';

export default function App() {
  const [cvProfile, setCvProfile] = useState(null);
  const [activeQuery, setActiveQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const handleParseText = async (rawText) => {
    setIsAnalyzing(true);
    setError(null);
    setCvProfile(null);

    try {
      const result = await analyzeWithGroq(rawText);
      setCvProfile(result);
      setActiveQuery(`${result.primaryRole} ${result.skills.slice(0, 3).join(' ')}`);
    } catch (err) {
      setError(err.message || 'Failed to analyze CV. Please check your VITE_GROQ_API_KEY in .env file.');
      console.error('Groq analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleUpdateSkills = (newSkills) => {
    if (!cvProfile) return;
    setCvProfile(prev => ({ ...prev, skills: newSkills }));
  };

  const handleUpdatePrimaryRole = (newRole) => {
    if (!cvProfile) return;
    setCvProfile(prev => ({ ...prev, primaryRole: newRole }));
    setActiveQuery(`${newRole} ${cvProfile.skills.slice(0, 3).join(' ')}`);
  };

  const handleReset = () => {
    setCvProfile(null);
    setActiveQuery('');
    setError(null);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* App Header */}
      <header style={{
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-color)',
        padding: '0.85rem 1.5rem',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Build & Tailor Your CV</h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Groq AI CV Analysis & Top 20 Compatible Jobs Dashboard.
            </p>
          </div>

          {cvProfile && (
            <button className="btn btn-secondary btn-sm" onClick={handleReset}>
              <RotateCcw size={14} /> Reset CV
            </button>
          )}
        </div>
      </header>

      {/* Main 2-Column Layout */}
      <div className="app-layout">
        {/* Center Column: Interactive Workspace */}
        <main style={{ minWidth: 0 }}>
          {/* Error Banner */}
          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 'var(--radius-md)',
              padding: '0.85rem 1.25rem',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              color: '#fca5a5',
              fontSize: '0.88rem'
            }}>
              <AlertCircle size={18} color="#ef4444" />
              <span>{error}</span>
              <button
                onClick={() => setError(null)}
                style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer', fontSize: '1rem', fontWeight: 700 }}
              >
                ×
              </button>
            </div>
          )}

          {/* 1. CV Upload */}
          <CVUploader
            onParseSuccess={handleParseText}
            isAnalyzing={isAnalyzing}
          />

          {/* 2. Top 20 Compatible Jobs Dashboard */}
          {cvProfile && (
            <JobsDashboard profile={cvProfile} />
          )}

          {/* 3. Candidate Profile + Skills Taxonomy */}
          {cvProfile && (
            <>
              <AIProfile
                profile={cvProfile}
                onUpdateSkills={handleUpdateSkills}
                onUpdatePrimaryRole={handleUpdatePrimaryRole}
              />

              {/* 4. Search Query Generator */}
              <KeywordGenerator
                profile={cvProfile}
                currentQuery={activeQuery}
                onQueryChange={setActiveQuery}
              />

              {/* 5. Live Search Link Launchers */}
              <SearchLinks
                query={activeQuery}
                seniority={cvProfile.seniority}
              />
            </>
          )}
        </main>

        {/* Right Column: Real-Time Live Preview */}
        <LivePreviewSheet profile={cvProfile} activeQuery={activeQuery} />
      </div>
    </div>
  );
}
