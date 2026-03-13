import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const listModels = async () => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // There isn't a direct listModels on the genAI object in the client SDK usually, 
    // it's an admin/REST API feature. 
    // But I can try the common model names.
    
    const modelsToTest = [
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      'gemini-pro',
      'gemini-1.0-pro'
    ];

    for (const modelName of modelsToTest) {
      try {
        console.log(`Testing model: ${modelName}...`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('hi');
        const response = await result.response;
        console.log(`✅ SUCCESS: ${modelName} works!`);
        return; // Stop at first success
      } catch (e) {
        console.log(`❌ FAILED: ${modelName} - ${e.message}`);
      }
    }
  } catch (error) {
    console.error('List Test Error:', error.message);
  }
};

listModels();
