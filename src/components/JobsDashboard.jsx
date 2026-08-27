import React, { useState, useEffect } from 'react';
import { searchJobsWithFirecrawl } from '../utils/firecrawlService';
import { ExternalLink, Sparkles, Search, Loader2, AlertCircle, RefreshCw, Globe, Zap } from 'lucide-react';

export default function JobsDashboard({ profile }) {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [searchInfo, setSearchInfo] = useState(null);

  // Auto-search when profile changes
  useEffect(() => {
    if (profile && profile.skills && profile.skills.length > 0) {
      fetchJobs();
    }
  }, [profile?.primaryRole, profile?.skills?.length]);

  const fetchJobs = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await searchJobsWithFirecrawl(profile);

      if (!result.success) {
        setError(result.error);
        setJobs([]);
      } else {
        setJobs(result.jobs || []);
        setSearchInfo({
          totalFound: result.totalFound,
          queries: result.queriesUsed
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to search for jobs.');
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Apply text filter
  const filteredJobs = jobs.filter(job => {
    if (!searchFilter) return true;
    const q = searchFilter.toLowerCase();
    return (
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.description.toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* Dashboard Header */}
      <div className="card" style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-elevated) 100%)' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-emerald"><Sparkles size={12} /> Real Job Postings</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              Top Jobs <span className="gradient-text">Matched to Your CV</span>
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Live web search for job postings matching your skills, role, and experience.
            </p>
          </div>

          {/* Quick Metrics & Refresh */}
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.25)', padding: '0.65rem 1rem', borderRadius: '10px', textAlign: 'center' }}>
              <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#34d399', display: 'block', lineHeight: 1 }}>
                {isLoading ? '...' : jobs.length}
              </span>
              <span style={{ fontSize: '0.72rem', color: '#6ee7b7', fontWeight: 600 }}>Results</span>
            </div>

            <button
              className="btn btn-secondary btn-sm"
              onClick={fetchJobs}
              disabled={isLoading}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              {isLoading ? <Loader2 size={14} className="spin" /> : <RefreshCw size={14} />}
              {isLoading ? 'Searching...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Search Filter */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1rem'
        }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
            <Search size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="input-field"
              placeholder="Filter results by title, company, or keyword..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              style={{ paddingLeft: '2.25rem', fontSize: '0.82rem', padding: '0.45rem 0.75rem 0.45rem 2.25rem' }}
            />
          </div>

          {searchInfo && (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Found {searchInfo.totalFound} results across {searchInfo.queries?.length || 0} searches
            </span>
          )}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="card" style={{
          padding: '1rem 1.25rem',
          marginBottom: '1rem',
          background: 'rgba(239, 68, 68, 0.15)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          color: '#fca5a5',
          fontSize: '0.85rem'
        }}>
          <AlertCircle size={18} color="#ef4444" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <Loader2 size={32} className="spin" color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
          <p style={{ fontSize: '1rem', fontWeight: 700 }}>Searching for compatible jobs...</p>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Querying Firecrawl for "{profile.primaryRole}" positions matching your {profile.skills?.length || 0} skills.
          </p>
        </div>
      )}

      {/* Job Results List */}
      {!isLoading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredJobs.length === 0 && !error && (
            <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '0.92rem', fontWeight: 600 }}>No job results found.</p>
              <p style={{ fontSize: '0.82rem' }}>Try clicking "Refresh" or check your Firecrawl API key.</p>
            </div>
          )}

          {filteredJobs.map((job, index) => (
            <div
              key={job.id}
              className="card"
              style={{
                borderLeft: '5px solid var(--primary)',
                padding: '1.25rem 1.5rem',
                position: 'relative'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                {/* Job Title & Source */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)' }}>
                      #{index + 1}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, lineHeight: 1.3 }}>{job.title}</h3>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <span style={{ fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Globe size={13} /> {job.company}
                    </span>
                  </div>

                  {/* Description */}
                  {job.description && (
                    <p style={{ fontSize: '0.83rem', color: 'var(--text-main)', lineHeight: '1.45', marginBottom: '0.5rem' }}>
                      {job.description.length > 200 ? job.description.slice(0, 200) + '...' : job.description}
                    </p>
                  )}

                  {/* Search Query Tag */}
                  {job.searchQuery && (
                    <span style={{
                      fontSize: '0.7rem',
                      background: 'var(--bg-subtle)',
                      color: 'var(--text-muted)',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '9999px',
                      border: '1px solid var(--border-color)'
                    }}>
                      Query: {job.searchQuery.slice(0, 50)}
                    </span>
                  )}
                </div>

                {/* Action Button */}
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                  style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <span>View Job</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
