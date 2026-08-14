import axios from 'axios';

/**
 * Generates contextual weather advice using Google Gemini API
 * TODO FOR STUDENTS: Inspect this service function to see how Gemini AI receives weather metrics.
 */
export async function generateGeminiWeatherTip(weather) {
  // TODO FOR STUDENTS: Set GEMINI_API_KEY in your backend/.env file
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey.includes('YOUR_GEMINI_API_KEY')) {
    console.warn('[AIService Warning] GEMINI_API_KEY is not set in backend/.env file.');
    return {
      summary: 'TODO: Add your Google Gemini API Key in backend/.env to generate AI contextual tips!',
      outfit: 'Add GEMINI_API_KEY in backend/.env file',
      activities: ['Add GEMINI_API_KEY in backend/.env file'],
      healthAlert: 'Add GEMINI_API_KEY in backend/.env file'
    };
  }

  try {
    const prompt = `
You are a friendly AI Weather Assistant for a Weather Dashboard application.
Analyze the following weather conditions for ${weather.city}:
- Temperature: ${weather.temp}°C
- Condition: ${weather.condition}
- Humidity: ${weather.humidity}%

Please provide simple advice formatted as raw JSON:
{
  "outfit": "Short clothing recommendation",
  "activities": ["Activity 1", "Activity 2"],
  "healthAlert": "Brief health or safety tip",
  "summary": "Catchy 1-sentence weather overview"
}
Output raw JSON string ONLY. No markdown formatting or codeblocks.
`;

    // Using Gemini 2.5 Flash model
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`;

    const response = await axios.post(geminiUrl, {
      contents: [{
        parts: [{ text: prompt }]
      }]
    }, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 8000
    });

    const candidateText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      throw new Error('Empty response from Gemini API');
    }

    const jsonCleaned = candidateText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedTip = JSON.parse(jsonCleaned);

    return {
      summary: parsedTip.summary || 'Weather summary generated.',
      outfit: parsedTip.outfit || 'Dress appropriately.',
      activities: Array.isArray(parsedTip.activities) ? parsedTip.activities : ['Indoor activities'],
      healthAlert: parsedTip.healthAlert || 'Stay safe.'
    };

  } catch (error) {
    console.error('[AIService Error]', error.response?.data || error.message);
    return {
      summary: 'Error generating Gemini AI tip. Check your GEMINI_API_KEY in backend/.env',
      outfit: 'Check GEMINI_API_KEY in backend/.env',
      activities: ['Check GEMINI_API_KEY in backend/.env'],
      healthAlert: 'Check GEMINI_API_KEY in backend/.env'
    };
  }
}
