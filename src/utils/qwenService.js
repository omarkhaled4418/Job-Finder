/**
 * Qwen AI CV Analysis Service
 * Sends raw CV text to Qwen API (DashScope / OpenAI-compatible endpoint)
 * and returns structured candidate analysis.
 */

const QWEN_API_URL = 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions';

const CV_ANALYSIS_PROMPT = `You are an expert AI recruiter and CV/Resume analyst. Analyze the following CV/Resume text and return a structured JSON response.

IMPORTANT: Return ONLY valid JSON, no markdown, no code fences, no extra text.

The JSON must have this exact structure:
{
  "candidateName": "Full name of the candidate",
  "email": "email address or null",
  "phone": "phone number or null",
  "linkedin": "full LinkedIn URL or null",
  "github": "full GitHub URL or null",
  "location": "city/country or null",
  "seniority": "Entry / Junior" or "Mid-Level" or "Senior" or "Lead / Architect",
  "primaryRole": "The single best-fit job title for this candidate",
  "targetTitles": ["Array of 3-5 relevant job titles this person could apply for"],
  "skills": ["Array of all technical skills, tools, frameworks, and methodologies found"],
  "summary": "A 2-3 sentence executive summary of this candidate's profile, strengths, and career focus",
  "experience": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "period": "Date range",
      "highlights": ["Key achievement 1", "Key achievement 2"]
    }
  ],
  "education": [
    {
      "degree": "Degree name",
      "school": "School name",
      "year": "Graduation year or null"
    }
  ],
  "strengths": ["Top 3-5 professional strengths"],
  "suggestions": ["2-3 suggestions to improve this CV for better ATS scoring"]
}

Rules:
- Extract ALL skills mentioned, including programming languages, frameworks, tools, cloud services, methodologies, and soft skills.
- EXPERIENCE: For each position, extract specific Job Title, Company Name, Period (e.g., "Jan 2021 - Present"), and 2-4 bullet points highlighting QUANTIFIABLE ACHIEVEMENTS (include metrics, %, numbers, scale, speed, or revenue gains wherever present or inferrable).
- EDUCATION: Extract Degree name (e.g., "B.S. in Computer Science"), Institution / School Name (e.g., "Stanford University"), and Graduation Year.
- The "primaryRole" should be the single most fitting job title based on the overall profile.
- The "summary" should be written in third person and sound professional.
- The "suggestions" should be actionable CV improvement tips.
- If information is missing or unclear, use null for that field.

CV/RESUME TEXT:
`;

/**
 * Analyze CV text using Qwen AI
 * @param {string} cvText - Raw CV/resume text content
 * @returns {Promise<Object>} Structured candidate analysis
 */
export async function analyzeWithQwen(cvText) {
  const apiKey = import.meta.env.VITE_QWEN_API_KEY || import.meta.env.VITE_DASHSCOPE_API_KEY || '';
  const modelName = import.meta.env.VITE_QWEN_MODEL || 'qwen-plus';

  if (!apiKey || !apiKey.trim()) {
    throw new Error('Qwen API key missing. Please set VITE_QWEN_API_KEY in your .env file and restart dev server.');
  }

  if (!cvText || !cvText.trim()) {
    throw new Error('CV text is empty. Please upload or paste your CV content.');
  }

  const requestBody = {
    model: modelName,
    messages: [
      {
        role: 'system',
        content: 'You are an expert ATS CV parser and career analyst. Output valid JSON only.'
      },
      {
        role: 'user',
        content: CV_ANALYSIS_PROMPT + cvText
      }
    ],
    temperature: 0.3
  };

  const response = await fetch(QWEN_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey.trim()}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData?.error?.message || errorData?.message || `API error: ${response.status}`;
    
    if (response.status === 401) {
      throw new Error('Invalid Qwen API key. Please check your VITE_QWEN_API_KEY in .env file.');
    }
    if (response.status === 429) {
      throw new Error('Qwen API rate limit exceeded. Please wait a moment and try again.');
    }
    throw new Error(errorMsg);
  }

  const data = await response.json();
  const generatedText = data?.choices?.[0]?.message?.content;

  if (!generatedText) {
    throw new Error('No response received from Qwen AI. Please try again.');
  }

  // Parse the JSON response
  let parsed;
  try {
    let cleanText = generatedText.trim();
    if (cleanText.startsWith('```json')) {
      cleanText = cleanText.slice(7);
    }
    if (cleanText.startsWith('```')) {
      cleanText = cleanText.slice(3);
    }
    if (cleanText.endsWith('```')) {
      cleanText = cleanText.slice(0, -3);
    }
    parsed = JSON.parse(cleanText.trim());
  } catch (parseError) {
    console.error('Failed to parse Qwen response:', generatedText);
    throw new Error('Failed to parse Qwen AI response. Please try again.');
  }

  return {
    candidateName: parsed.candidateName || 'Candidate',
    email: parsed.email || null,
    phone: parsed.phone || null,
    linkedin: parsed.linkedin || null,
    github: parsed.github || null,
    location: parsed.location || null,
    seniority: parsed.seniority || 'Mid-Level',
    primaryRole: parsed.primaryRole || 'Software Professional',
    targetTitles: parsed.targetTitles || [],
    skills: parsed.skills || [],
    summary: parsed.summary || 'No summary generated.',
    experience: parsed.experience || [],
    education: parsed.education || [],
    strengths: parsed.strengths || [],
    suggestions: parsed.suggestions || [],
    rawTextLength: cvText.length,
    analyzedAt: new Date().toLocaleTimeString(),
    analysisSource: 'qwen-ai',
    modelUsed: modelName
  };
}
