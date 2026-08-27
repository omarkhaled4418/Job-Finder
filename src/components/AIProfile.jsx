import React, { useState } from 'react';
import { User, Mail, Linkedin, Github, Plus, X, Edit2, Check, MapPin, Sparkles, Lightbulb, TrendingUp, GraduationCap, Briefcase } from 'lucide-react';

export default function AIProfile({ profile, onUpdateSkills, onUpdatePrimaryRole }) {
  const [newSkillInput, setNewSkillInput] = useState('');
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [isEditingRole, setIsEditingRole] = useState(false);
  const [roleInput, setRoleInput] = useState(profile.primaryRole);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkillInput.trim() && !profile.skills.includes(newSkillInput.trim())) {
      onUpdateSkills([...profile.skills, newSkillInput.trim()]);
      setNewSkillInput('');
      setShowAddSkill(false);
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    onUpdateSkills(profile.skills.filter(s => s !== skillToRemove));
  };

  const handleSaveRole = () => {
    if (roleInput.trim()) {
      onUpdatePrimaryRole(roleInput.trim());
      setIsEditingRole(false);
    }
  };

  const isAI = profile.analysisSource === 'qwen-ai';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
      {/* Header Card */}
      <div className="card">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.25rem',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '1rem'
        }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '12px',
              background: 'var(--primary-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <User size={26} color="var(--primary)" />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{profile.candidateName}</h2>
                <span className="badge badge-indigo">{profile.seniority}</span>
                {isAI && <span className="badge badge-purple"><Sparkles size={11} /> Qwen AI ({profile.modelUsed || 'qwen-plus'})</span>}
              </div>

              {/* Editable Role Title */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.15rem' }}>
                {isEditingRole ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <input type="text" className="input-field" value={roleInput}
                      onChange={(e) => setRoleInput(e.target.value)}
                      style={{ padding: '0.2rem 0.5rem', fontSize: '0.85rem', width: '200px' }} autoFocus />
                    <button onClick={handleSaveRole} className="btn btn-primary btn-sm" style={{ padding: '0.2rem 0.5rem' }}>
                      <Check size={14} />
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--primary)' }}>{profile.primaryRole}</span>
                    <button onClick={() => setIsEditingRole(true)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                      <Edit2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Badges */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {profile.location && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <MapPin size={13} color="var(--primary)" /> {profile.location}
              </span>
            )}
            {profile.email && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Mail size={13} color="var(--primary)" /> {profile.email}
              </span>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: '0.8rem', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none', fontWeight: 600 }}>
                <Linkedin size={13} /> LinkedIn
              </a>
            )}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: '0.8rem', color: '#c084fc', display: 'flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none', fontWeight: 600 }}>
                <Github size={13} /> GitHub
              </a>
            )}
          </div>
        </div>

        {/* AI Summary */}
        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Sparkles size={13} color="#c084fc" /> AI Executive Summary
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', background: 'var(--bg-subtle)', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--border-color)', lineHeight: '1.55' }}>
            {profile.summary}
          </p>
        </div>

        {/* Skills Cloud */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Extracted Core Skills ({profile.skills.length})
            </span>
            {!showAddSkill && (
              <button onClick={() => setShowAddSkill(true)} style={{ background: 'none', border: 'none', color: 'var(--primary-hover)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px' }}>
                <Plus size={13} /> Add Skill
              </button>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
            {profile.skills.map((skill, idx) => (
              <div key={idx} className="skill-chip">
                <span>{skill}</span>
                <button onClick={() => handleRemoveSkill(skill)}><X size={12} /></button>
              </div>
            ))}

            {showAddSkill && (
              <form onSubmit={handleAddSkill} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <input type="text" className="input-field" placeholder="Skill name" value={newSkillInput}
                  onChange={(e) => setNewSkillInput(e.target.value)}
                  style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', width: '130px' }} autoFocus />
                <button type="submit" className="btn btn-primary btn-sm" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Add</button>
                <button type="button" onClick={() => setShowAddSkill(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.75rem', cursor: 'pointer' }}>Cancel</button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Work Experience & Education Sections */}
      {(profile.experience?.length > 0 || profile.education?.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          {/* Experience */}
          {profile.experience?.length > 0 && (
            <div className="card">
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Briefcase size={14} color="var(--primary)" /> Work Experience
              </h4>
              {profile.experience.map((exp, idx) => (
                <div key={idx} style={{ marginBottom: idx < profile.experience.length - 1 ? '1rem' : 0, paddingBottom: idx < profile.experience.length - 1 ? '0.85rem' : 0, borderBottom: idx < profile.experience.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.25rem' }}>
                    <h5 style={{ fontSize: '0.92rem', fontWeight: 700 }}>{exp.title}</h5>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{exp.period}</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--primary-hover)', fontWeight: 600, marginBottom: '0.35rem' }}>{exp.company}</p>
                  {exp.highlights?.map((h, hi) => (
                    <p key={hi} style={{ fontSize: '0.8rem', color: 'var(--text-muted)', paddingLeft: '0.75rem', position: 'relative', marginBottom: '0.15rem' }}>
                      <span style={{ position: 'absolute', left: 0 }}>•</span> {h}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* Education + Strengths + Suggestions Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Education */}
            {profile.education?.length > 0 && (
              <div className="card">
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <GraduationCap size={14} color="var(--primary)" /> Education
                </h4>
                {profile.education.map((edu, idx) => (
                  <div key={idx} style={{ marginBottom: idx < profile.education.length - 1 ? '0.6rem' : 0 }}>
                    <span style={{ fontSize: '0.88rem', fontWeight: 700 }}>{edu.degree}</span>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{edu.school} {edu.year ? `(${edu.year})` : ''}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Strengths */}
            {profile.strengths?.length > 0 && (
              <div className="card">
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <TrendingUp size={14} color="#10b981" /> Key Strengths
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {profile.strengths.map((s, idx) => (
                    <span key={idx} className="badge badge-emerald">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {/* AI CV Improvement Suggestions */}
            {profile.suggestions?.length > 0 && (
              <div className="card" style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: '#fbbf24', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Lightbulb size={14} color="#f59e0b" /> AI Improvement Suggestions
                </h4>
                {profile.suggestions.map((s, idx) => (
                  <p key={idx} style={{ fontSize: '0.82rem', color: '#fde68a', marginBottom: '0.3rem', paddingLeft: '0.75rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0 }}>{idx + 1}.</span> {s}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
