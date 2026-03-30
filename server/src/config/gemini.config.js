import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error('GEMINI_API_KEY is not defined in your .env file');
}

const client = new GoogleGenerativeAI({ apiKey });
const model = client.getGenerativeModel({ model: 'gemini-2.0-flash' });

export const generateContent = async (prompt) => {
  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Gemini API Error:', error.message);
    throw error;
  }
};
