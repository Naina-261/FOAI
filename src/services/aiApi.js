import axios from 'axios';
import { HF_API_BASE, HF_MODEL } from '../utils/constants';

// Call Hugging Face Mistral API for chatbot
export const callAI = async (message, context = '') => {
  try {
    const token = import.meta.env.VITE_AI_TOKEN;
    if (!token) {
      throw new Error('Missing VITE_AI_TOKEN. Add it to .env.local to use the assistant.');
    }

    const fullPrompt = `You are a dashboard assistant.

You ONLY answer from dashboard data.

If answer is unavailable in dashboard data, respond:
'I only answer using dashboard data.'

DATA:
${context || 'No dashboard data is currently loaded.'}

QUESTION:
${message}

ANSWER:`;

    const response = await axios.post(
      `${HF_API_BASE}/${HF_MODEL}`,
      {
        inputs: fullPrompt,
        parameters: {
          max_new_tokens: 150,
          temperature: 0.2,
          top_p: 0.8,
          return_full_text: false,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data && response.data[0]) {
      const generatedText = response.data[0].generated_text;
      const responseText = generatedText.replace(fullPrompt, '').replace(/^ANSWER:\s*/i, '').trim();
      return responseText || "I only answer using dashboard data.";
    }

    return "I only answer using dashboard data.";
  } catch (error) {
    console.error('Error calling AI:', error);
    throw error;
  }
};

// Build context from dashboard data for AI
export const buildAIContext = (issData, astronauts, news) => {
  let context = '';

  if (issData) {
    context += `\nCURRENT ISS DATA:\n`;
    context += `- Latitude: ${issData.latitude}\n`;
    context += `- Longitude: ${issData.longitude}\n`;
    context += `- Speed: ${issData.speed} km/h\n`;
    context += `- Location: ${issData.location}\n`;
  }

  if (astronauts) {
    context += `\nASTRONAUTS IN SPACE: ${astronauts.count}\n`;
    astronauts.people.forEach(person => {
      context += `- ${person.name} (${person.craft})\n`;
    });
  }

  if (news && news.length > 0) {
    context += `\nLATEST NEWS (${news.length} articles):\n`;
    news.slice(0, 10).forEach((article, index) => {
      context += `${index + 1}. ${article.title}\n`;
      if (article.description) {
        context += `   Description: ${article.description}\n`;
      }
    });
  }

  return context;
};
