import { MOCK_JOBS } from '../data/mockJobs';

/**
 * Computes match percentage and compatibility explanation for a single job against candidate profile.
 */
export function calculateJobMatch(job, profile) {
  if (!profile || !profile.skills) {
    return {
      job,
      score: 50,
      matchingSkills: [],
      missingSkills: job.requiredSkills || [],
      explanation: 'Upload your CV to see personalized compatibility analysis.'
    };
  }

  const candidateSkillsLower = profile.skills.map(s => s.toLowerCase());
  const jobSkills = job.requiredSkills || [];

  // 1. Skill Match Calculation (70% Weight)
  const matchingSkills = [];
  const missingSkills = [];

  jobSkills.forEach(skill => {
    const sLower = skill.toLowerCase();
    if (candidateSkillsLower.some(cs => cs === sLower || cs.includes(sLower) || sLower.includes(cs))) {
      matchingSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const skillScore = jobSkills.length > 0
    ? (matchingSkills.length / jobSkills.length) * 70
    : 35;

  // 2. Role Title & Target Domain Match (20% Weight)
  let titleScore = 5;
  const candidateRole = (profile.primaryRole || '').toLowerCase();
  const jobTitleLower = job.title.toLowerCase();

  if (jobTitleLower.includes(candidateRole) || candidateRole.split(' ').some(w => w.length > 3 && jobTitleLower.includes(w))) {
    titleScore = 20;
  } else if (profile.targetTitles?.some(t => jobTitleLower.includes(t.toLowerCase()))) {
    titleScore = 15;
  }

  // 3. Seniority Match (10% Weight)
  let seniorityScore = 5;
  if (profile.seniority && job.experienceLevel) {
    if (profile.seniority.toLowerCase().includes(job.experienceLevel.toLowerCase()) ||
        job.experienceLevel.toLowerCase().includes(profile.seniority.toLowerCase())) {
      seniorityScore = 10;
    }
  }

  // Calculate final percentage score (clamped between 35% and 99%)
  const totalScore = Math.min(99, Math.max(35, Math.round(skillScore + titleScore + seniorityScore)));

  // Generate explanation string
  const explanation = `Matches ${matchingSkills.length} of ${jobSkills.length} required skills (${matchingSkills.slice(0, 4).join(', ')}). ${titleScore >= 15 ? 'Role title is highly aligned.' : ''}`;

  return {
    job,
    score: totalScore,
    matchingSkills,
    missingSkills,
    explanation
  };
}

/**
 * Returns Top 20 Compatible Jobs sorted by highest match score.
 */
export function getTop20CompatibleJobs(profile) {
  const scoredJobs = MOCK_JOBS.map(job => calculateJobMatch(job, profile));
  
  // Sort descending by score
  scoredJobs.sort((a, b) => b.score - a.score);

  // Return Top 20
  return scoredJobs.slice(0, 20);
}
