import dotenv from 'dotenv';
dotenv.config();

const listModelsRaw = async () => {
  const apiKey = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`;
  
  try {
    console.log(`Listing models from: ${url.replace(apiKey, 'REDACTED')}`);
    const response = await fetch(url);
    const data = await response.json();
    
    console.log('Status:', response.status);
    if (response.ok) {
      console.log('Available Models:', JSON.stringify(data.models.map(m => m.name), null, 2));
    } else {
      console.log('Error Listing Models:', JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.error('Fetch Error:', error.message);
  }
};

listModelsRaw();
