import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const testAI = async () => {
  try {
    console.log('Testing AI Generation with model: gemini-1.5-flash...');
    console.log('API Key:', process.env.GEMINI_API_KEY ? 'FOUND (starts with ' + process.env.GEMINI_API_KEY.substring(0, 5) + ')' : 'MISSING');
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = 'Generate a simple JSON object for a coffee shop website with hero title and subtitle.';
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('AI Response:', text);
    console.log('SUCCESS!');
  } catch (error) {
    console.error('--- AI TEST FAILED ---');
    console.error('Message:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else {
      console.error('Full Error:', error);
    }
  }
};

testAI();
