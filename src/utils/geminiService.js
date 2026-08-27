/**
 * Gemini AI CV Analysis Service
 * Sends raw CV text to Google Gemini API and returns structured candidate analysis.
 */

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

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
- The "primaryRole" should be the single most fitting job title based on the overall profile.
- The "summary" should be written in third person and sound professional.
- The "suggestions" should be actionable CV improvement tips.
- If information is missing or unclear, use null for that field.
- For PDF binary content that cannot be read, still try to extract whatever text is visible.

CV/RESUME TEXT:
`;

/**
 * Analyze CV text using Google Gemini AI
 * @param {string} cvText - Raw CV/resume text content
 * @param {string} apiKey - Google Gemini API key
 * @returns {Promise<Object>} Structured candidate analysis
 */
export async function analyzeWithGemini(cvText) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

  if (!apiKey || !apiKey.trim()) {
    throw new Error('Gemini API key missing. Please set VITE_GEMINI_API_KEY in your .env file and restart the dev server.');
  }

  if (!cvText || !cvText.trim()) {
    throw new Error('CV text is empty. Please upload or paste your CV content.');
  }

  const requestBody = {
    contents: [
      {
        parts: [
          {
            text: CV_ANALYSIS_PROMPT + cvText
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 4096,
      responseMimeType: "application/json"
    }
  };

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMsg = errorData?.error?.message || `API error: ${response.status}`;
    
    if (response.status === 400) {
      throw new Error('Invalid API key or request. Please check your Gemini API key.');
    }
    if (response.status === 429) {
      throw new Error('Rate limit exceeded. Please wait a moment and try again.');
    }
    throw new Error(errorMsg);
  }

  const data = await response.json();

  // Extract the generated text
  const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!generatedText) {
    throw new Error('No response received from Gemini AI. Please try again.');
  }

  // Parse the JSON response
  let parsed;
  try {
    // Clean up potential markdown fences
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
    console.error('Failed to parse Gemini response:', generatedText);
    throw new Error('Failed to parse AI response. Please try again.');
  }

  // Normalize and fill defaults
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
    analysisSource: 'gemini-ai'
  };
}
