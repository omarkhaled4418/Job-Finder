/**
 * Firecrawl Job Search Service
 * Uses the Firecrawl Search API (v2) to find real job postings
 * matching the candidate's CV profile.
 */

const FIRECRAWL_API_URL = 'https://api.firecrawl.dev/v2/search';

/**
 * Build search queries from the candidate profile
 * @param {Object} profile - The AI-extracted CV profile
 * @returns {string[]} Array of search queries to try
 */
function buildJobSearchQueries(profile) {
  const queries = [];
  const role = profile.primaryRole || 'Software Developer';
  const topSkills = (profile.skills || []).slice(0, 4).join(' ');
  const location = profile.location || '';

  // Primary query: role + top skills + "job"
  queries.push(`${role} job openings ${topSkills}`);

  // Target titles queries
  if (profile.targetTitles && profile.targetTitles.length > 0) {
    queries.push(`${profile.targetTitles[0]} job hiring ${topSkills}`);
  }

  // Location-specific query
  if (location) {
    queries.push(`${role} job ${location}`);
  }

  return queries;
}

/**
 * Search for real job postings using Firecrawl API
 * @param {Object} profile - The AI-extracted CV profile
 * @returns {Promise<Object>} Search results with job listings
 */
export async function searchJobsWithFirecrawl(profile) {
  const apiKey = import.meta.env.VITE_FIRECRAWL_API_KEY || '';

  if (!apiKey || !apiKey.trim()) {
    return {
      success: false,
      error: 'Firecrawl API key missing. Set VITE_FIRECRAWL_API_KEY in your .env file.',
      jobs: []
    };
  }

  const queries = buildJobSearchQueries(profile);
  const allResults = [];

  // Search with multiple queries to get diverse results
  for (const query of queries) {
    try {
      const response = await fetch(FIRECRAWL_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey.trim()}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: query,
          limit: 10,
          tbs: 'qdr:w',  // Past week results
          timeout: 30000
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.warn(`Firecrawl search failed for query "${query}":`, errorData);
        continue;
      }

      const data = await response.json();

      if (data.success && data.data) {
        // Extract web results
        const webResults = data.data.web || data.data || [];
        const results = Array.isArray(webResults) ? webResults : [];
        allResults.push(...results.map(r => ({ ...r, searchQuery: query })));
      }
    } catch (err) {
      console.warn(`Firecrawl fetch error for query "${query}":`, err);
    }
  }

  // Deduplicate by URL
  const seen = new Set();
  const uniqueResults = allResults.filter(r => {
    const url = r.url || r.metadata?.url || '';
    if (!url || seen.has(url)) return false;
    seen.add(url);
    return true;
  });

  // Convert Firecrawl results to job cards
  const jobs = uniqueResults.map((result, index) => {
    const title = result.title || result.metadata?.title || 'Job Posting';
    const description = result.description || result.metadata?.description || '';
    const url = result.url || result.metadata?.url || '#';
    const domain = extractDomain(url);

    return {
      id: `fc-${index}`,
      title: cleanJobTitle(title),
      company: domain,
      url: url,
      description: description,
      source: 'Firecrawl Search',
      searchQuery: result.searchQuery || ''
    };
  });

  return {
    success: true,
    jobs: jobs.slice(0, 20),
    totalFound: uniqueResults.length,
    queriesUsed: queries
  };
}

/**
 * Extract domain name from URL for company name fallback
 */
function extractDomain(url) {
  try {
    const hostname = new URL(url).hostname;
    return hostname
      .replace('www.', '')
      .replace('.com', '')
      .replace('.org', '')
      .replace('.io', '')
      .replace('.co', '')
      .split('.')[0]
      .charAt(0).toUpperCase() + hostname.replace('www.', '').split('.')[0].slice(1);
  } catch {
    return 'Job Board';
  }
}

/**
 * Clean up search result title to look like a job title
 */
function cleanJobTitle(title) {
  // Remove common suffixes like " - LinkedIn", " | Indeed", " - Company"
  return title
    .replace(/\s*[-|]\s*(LinkedIn|Indeed|Glassdoor|ZipRecruiter|Monster|CareerBuilder|SimplyHired).*$/i, '')
    .replace(/\s*[-|]\s*\d+\s*new.*$/i, '')
    .trim()
    .slice(0, 120);
}
