/**
 * Groq AI CV Analysis Service
 * Sends raw CV text to Groq Cloud API (OpenAI-compatible endpoint)
 * and returns structured candidate analysis at ultra-fast inference speed.
 */

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const CV_ANALYSIS_PROMPT = `You are an expert ATS CV parser and career analyst. Analyze the following CV/Resume text and return a structured JSON object.

Your response MUST be a single, valid JSON object following this exact JSON structure:
{
  "candidateName": "Full name of the candidate",
  "email": "email address or null",
  "phone": "phone number or null",
  "linkedin": "full LinkedIn URL or null",
  "github": "full GitHub URL or null",
  "location": "city/country or null",
  "seniority": "Senior",
  "primaryRole": "The single best-fit job title for this candidate",
  "targetTitles": ["Job Title 1", "Job Title 2", "Job Title 3"],
  "skills": ["Skill 1", "Skill 2", "Skill 3"],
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
  "strengths": ["Top professional strength 1", "Top professional strength 2"],
  "suggestions": ["CV improvement tip 1", "CV improvement tip 2"]
}

Guidelines & Rules:
- "seniority" MUST be one of: "Entry / Junior", "Mid-Level", "Senior", or "Lead / Architect".
- Extract ALL technical skills, programming languages, frameworks, cloud services, tools, methodologies, and soft skills found.
- EXPERIENCE: For each position, extract specific Job Title, Company Name, Period (e.g., "Jan 2021 - Present"), and 2-4 bullet points highlighting achievements.
- EDUCATION: Extract Degree name, Institution / School Name, and Graduation Year.
- "primaryRole": The single most fitting job title based on the candidate's experience.
- "summary": Professional 2-3 sentence summary written in third person.
- "suggestions": Actionable tips to improve this CV for ATS resume screeners.
- If any detail is missing or unknown, use null for that field.

CV/RESUME TEXT TO ANALYZE:
`;

/**
 * Analyze CV text using Groq AI
 * @param {string} cvText - Raw CV/resume text content
 * @returns {Promise<Object>} Structured candidate analysis
 */
export async function analyzeWithGroq(cvText) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY || '';
  const modelName = import.meta.env.VITE_GROQ_MODEL || 'llama-3.3-70b-versatile';

  if (!apiKey || !apiKey.trim()) {
    throw new Error('Groq API key missing. Please set VITE_GROQ_API_KEY in your .env file and restart dev server.');
  }

  if (!cvText || !cvText.trim()) {
    throw new Error('CV text is empty. Please upload or paste your CV content.');
  }

  const requestBody = {
    model: modelName,
    messages: [
      {
        role: 'system',
        content: 'You are an expert ATS CV parser and career analyst. Respond strictly with a valid JSON object.'
      },
      {
        role: 'user',
        content: CV_ANALYSIS_PROMPT + cvText
      }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.1
  };

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey.trim()}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData?.error?.message || errorData?.message || `Groq API error: ${response.status}`;
    
    if (response.status === 401) {
      throw new Error('Invalid Groq API key. Get a free key at https://console.groq.com/keys and add VITE_GROQ_API_KEY to your .env file.');
    }
    if (response.status === 429) {
      throw new Error('Groq API rate limit exceeded. Please wait a moment and try again.');
    }
    throw new Error(errorMsg);
  }

  const data = await response.json();
  const generatedText = data?.choices?.[0]?.message?.content;

  if (!generatedText) {
    throw new Error('No response received from Groq AI. Please try again.');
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
    console.error('Failed to parse Groq response:', generatedText);
    throw new Error('Failed to parse Groq AI response. Please try again.');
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
    analysisSource: 'groq-ai',
    modelUsed: modelName
  };
}
