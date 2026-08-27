export function buildLinkedInJobUrl(query, options = {}) {
  const { remoteOnly, past24h, pastWeek, seniority } = options;
  const params = new URLSearchParams();
  params.set('keywords', query || 'Software Engineer');
  if (remoteOnly) params.set('f_WT', '2');
  if (past24h) params.set('f_TPR', 'r86400');
  else if (pastWeek) params.set('f_TPR', 'r604800');
  if (seniority === 'Entry / Junior') params.set('f_E', '2');
  else if (seniority === 'Senior' || seniority === 'Lead / Architect') params.set('f_E', '4');
  return `https://www.linkedin.com/jobs/search/?${params.toString()}`;
}

export function buildUpworkJobUrl(query, options = {}) {
  const { jobType } = options;
  const params = new URLSearchParams();
  params.set('q', query || 'React developer');
  params.set('sort', 'recency');
  if (jobType === 'hourly') params.set('t', '0');
  else if (jobType === 'fixed') params.set('t', '1');
  return `https://www.upwork.com/nx/search/jobs/?${params.toString()}`;
}

export function buildIndeedUrl(query, options = {}) {
  const params = new URLSearchParams();
  params.set('q', query);
  if (options.remoteOnly) params.set('l', 'Remote');
  return `https://www.indeed.com/jobs?${params.toString()}`;
}

export function buildRemoteOKUrl(query) {
  return `https://remoteok.com/remote-${encodeURIComponent(query.toLowerCase().replace(/\s+/g, '-'))}-jobs`;
}

export function buildGoogleJobsUrl(query, options = {}) {
  const qStr = options.remoteOnly ? `${query} remote jobs` : `${query} jobs`;
  return `https://www.google.com/search?q=${encodeURIComponent(qStr)}&ibp=htc;jobs`;
}
