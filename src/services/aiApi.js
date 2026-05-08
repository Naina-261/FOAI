import axios from 'axios';
import { HF_API_BASE, HF_MODEL } from '../utils/constants';

// Call Hugging Face Mistral API for chatbot
export const callAI = async (message, context = '') => {
  try {
    const systemPrompt = `You are a dashboard assistant for an ISS & News Dashboard. 
You ONLY answer questions using the provided dashboard data. 
If the answer is not available in the dashboard data, respond with exactly: "I only answer using dashboard data."
Do not make up information or provide general knowledge answers.`;

    const fullPrompt = context 
      ? `${systemPrompt}\n\nDASHBOARD DATA:\n${context}\n\nQUESTION: ${message}`
      : `${systemPrompt}\n\nQUESTION: ${message}`;

    const response = await axios.post(
      `${HF_API_BASE}/${HF_MODEL}`,
      {
        inputs: fullPrompt,
        parameters: {
          max_new_tokens: 150,
          temperature: 0.7,
          top_p: 0.9,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_AI_TOKEN}`,
        },
      }
    );

    if (response.data && response.data[0]) {
      const generatedText = response.data[0].generated_text;
      // Extract only the response part (after the prompt)
      const responseText = generatedText.split('QUESTION:')[1] || generatedText;
      return responseText.trim();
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
    news.slice(0, 5).forEach((article, index) => {
      context += `${index + 1}. ${article.title}\n`;
    });
  }

  return context;
};
