import React, { useState, useRef } from 'react';
import { UploadCloud, Code2, Brain, Palette, Briefcase, Sparkles, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { SAMPLE_CVS } from '../utils/sampleCVs';
import { extractTextFromPDF } from '../utils/pdfExtractor';

export default function CVUploader({ onParseSuccess, isAnalyzing }) {
  const [activeTab, setActiveTab] = useState('upload');
  const [pastedText, setPastedText] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState('');
  const [fileError, setFileError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const processFile = async (file) => {
    setFileName(file.name);
    setFileError('');

    const isPDF = file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf';

    if (isPDF) {
      // Extract text from PDF using pdfjs-dist
      try {
        const extractedText = await extractTextFromPDF(file);
        onParseSuccess(extractedText, file.name);
      } catch (err) {
        console.error('PDF extraction error:', err);
        setFileError(err.message || 'Failed to extract text from PDF. Try pasting your CV text instead.');
      }
    } else {
      // For .txt, .docx, and other text-based files
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result;
        if (text) {
          onParseSuccess(text, file.name);
        }
      };
      reader.readAsText(file);
    }
  };

  const handlePasteSubmit = (e) => {
    e.preventDefault();
    if (!pastedText.trim()) return;
    onParseSuccess(pastedText, 'Pasted Text');
  };

  const handlePresetSelect = (preset) => {
    onParseSuccess(preset.text, preset.title);
  };

  const getPresetIcon = (iconName) => {
    switch (iconName) {
      case 'Code2': return <Code2 size={18} color="#4f46e5" />;
      case 'Brain': return <Brain size={18} color="#7c3aed" />;
      case 'Palette': return <Palette size={18} color="#0284c7" />;
      case 'Briefcase': return <Briefcase size={18} color="#10b981" />;
      default: return <Sparkles size={18} color="#4f46e5" />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
      {/* Upload Banner */}
      <div style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        boxShadow: 'var(--shadow-card)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'var(--primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)',
            flexShrink: 0
          }}>
            {isAnalyzing ? <Loader2 size={20} className="spin-icon" /> : <Sparkles size={20} />}
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
              {isAnalyzing ? 'Analyzing your CV with Groq AI...' : 'Upload your CV for Groq AI Analysis'}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {isAnalyzing 
                ? 'Groq AI is extracting your profile, experience, skills & ATS recommendations...' 
                : 'Groq AI will deeply analyze your resume to extract skills, experience & job recommendations.'}
            </p>
          </div>
        </div>

        {/* Input Selector */}
        {!isAnalyzing && (
          <div style={{
            display: 'inline-flex',
            background: 'var(--bg-subtle)',
            padding: '4px',
            borderRadius: '10px',
            border: '1px solid var(--border-color)'
          }}>
            {['upload', 'paste', 'preset'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: '7px',
                  border: 'none',
                  background: activeTab === tab ? 'var(--primary)' : 'transparent',
                  color: activeTab === tab ? '#ffffff' : 'var(--text-muted)',
                  boxShadow: activeTab === tab ? '0 2px 6px rgba(99, 102, 241, 0.3)' : 'none',
                  fontWeight: 600,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {tab === 'upload' ? 'Upload File' : tab === 'paste' ? 'Paste Text' : 'Sample CVs'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Upload Card */}
      {!isAnalyzing && (
        <div className="card">
          {/* Tab 1: File Drop Zone */}
          {activeTab === 'upload' && (
            <div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.docx,.txt"
                style={{ display: 'none' }}
              />
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                style={{
                  border: `2px dashed ${dragOver ? 'var(--primary)' : 'var(--border-color)'}`,
                  borderRadius: 'var(--radius-md)',
                  padding: '2.5rem 1.5rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: dragOver ? 'var(--primary-light)' : 'var(--bg-subtle)',
                  transition: 'all 0.2s ease'
                }}
              >
                <UploadCloud size={38} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
                <p style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  Drop your CV here, or <span style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Browse File</span>
                </p>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Supports PDF, DOCX, TXT</span>

                {fileName && !fileError && (
                  <div style={{ marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#047857', fontSize: '0.85rem', fontWeight: 600 }}>
                    <CheckCircle size={16} /> Loaded: {fileName}
                  </div>
                )}

                {fileError && (
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#b91c1c', fontSize: '0.82rem', fontWeight: 500 }}>
                    <AlertCircle size={16} color="#dc2626" />
                    <span>{fileError}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 2: Paste Text */}
          {activeTab === 'paste' && (
            <form onSubmit={handlePasteSubmit}>
              <textarea
                className="input-field"
                rows={5}
                placeholder="Paste your CV text here..."
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                style={{ resize: 'vertical', marginBottom: '1rem' }}
              />
              <button type="submit" className="btn btn-primary" disabled={!pastedText.trim()}>
                Analyze with Groq AI
              </button>
            </form>
          )}

          {/* Tab 3: Presets */}
          {activeTab === 'preset' && (
            <div>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.85rem' }}>
                Select a sample CV for instant AI-powered analysis:
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                {SAMPLE_CVS.map((preset) => (
                  <div
                    key={preset.id}
                    onClick={() => handlePresetSelect(preset)}
                    style={{
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; }}
                  >
                    {getPresetIcon(preset.icon)}
                    <div>
                      <h4 style={{ fontSize: '0.88rem', fontWeight: 700 }}>{preset.title}</h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{preset.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
