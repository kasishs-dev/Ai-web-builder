import dotenv from 'dotenv';
dotenv.config();

const testRawFetch = async () => {
  const apiKey = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  
  const payload = {
    contents: [{
      parts: [{
        text: "Tell me a joke about AI."
      }]
    }]
  };

  try {
    console.log(`Sending raw fetch request to: ${url.replace(apiKey, 'REDACTED')}`);
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    console.log('Status:', response.status);
    console.log('Response Body:', JSON.stringify(data, null, 2));

    if (response.ok) {
      console.log('✅ RAW FETCH SUCCESS!');
    } else {
      console.log('❌ RAW FETCH FAILED!');
    }
  } catch (error) {
    console.error('Fetch Error:', error.message);
  }
};

testRawFetch();
