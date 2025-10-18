import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const generatePitch = async (idea, tone = 'Formal') => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `You are an expert startup consultant. Generate a comprehensive startup pitch for the following idea:

Startup Idea: ${idea}
Tone: ${tone}

Please provide a structured response in the following JSON format:
{
  "startupName": "Creative and memorable startup name",
  "tagline": "Catchy one-line tagline",
  "elevatorPitch": "A compelling 2-3 sentence elevator pitch",
  "problem": "The problem this startup solves",
  "solution": "How the startup solves this problem",
  "targetAudience": "Primary target audience description",
  "landingPageCopy": "Engaging landing page headline and subheadline",
  "keyFeatures": ["Feature 1", "Feature 2", "Feature 3"],
  "valueProposition": "Clear value proposition statement"
}

Make it ${tone.toLowerCase()} and compelling.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    // Fallback if JSON parsing fails
    return {
      startupName: "Your Startup",
      tagline: "Innovation at its finest",
      elevatorPitch: text,
      problem: "Market problem",
      solution: "Your solution",
      targetAudience: "Your target users",
      landingPageCopy: "Welcome to the future",
      keyFeatures: ["Feature 1", "Feature 2"],
      valueProposition: "Your value proposition"
    };
  } catch (error) {
    console.error('Error generating pitch:', error);
    throw error;
  }
};

