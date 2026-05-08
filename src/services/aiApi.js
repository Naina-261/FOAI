const UNAVAILABLE_RESPONSE = 'Data currently unavailable from dashboard sources.';
const DASHBOARD_ONLY_RESPONSE = 'I only answer using dashboard data.';

const normalize = (value = '') => value.toString().toLowerCase();

const hasDashboardData = (context) => {
  return Boolean(
    context &&
      !context.includes('No dashboard data') &&
      (context.includes('CURRENT ISS DATA') || context.includes('ASTRONAUTS IN SPACE') || context.includes('LATEST NEWS'))
  );
};

const getMatchingNewsLines = (question, context) => {
  const keywords = normalize(question)
    .split(/\W+/)
    .filter(word => word.length > 3);

  return context
    .split('\n')
    .filter(line => /^\d+\./.test(line.trim()) || line.trim().startsWith('Description:'))
    .filter(line => keywords.length === 0 || keywords.some(keyword => normalize(line).includes(keyword)))
    .slice(0, 6);
};

// Local, deterministic dashboard assistant. It makes no internet or model calls.
export const callAI = async (message, context = '') => {
  try {
    if (!hasDashboardData(context)) {
      return UNAVAILABLE_RESPONSE;
    }

    const question = normalize(message);

    if (question.includes('iss') || question.includes('location') || question.includes('latitude') || question.includes('longitude') || question.includes('speed')) {
      const issBlock = context.match(/CURRENT ISS DATA:\n([\s\S]*?)(\n\n|$)/)?.[1]?.trim();
      return issBlock ? `Current ISS data:\n${issBlock}` : UNAVAILABLE_RESPONSE;
    }

    if (question.includes('astronaut') || question.includes('people') || question.includes('spacecraft') || question.includes('craft')) {
      const astronautBlock = context.match(/ASTRONAUTS IN SPACE:[\s\S]*?(?=\n\nLATEST NEWS|\n\nCURRENT ISS DATA|$)/)?.[0]?.trim();
      return astronautBlock ? astronautBlock : UNAVAILABLE_RESPONSE;
    }

    if (question.includes('news') || question.includes('headline') || question.includes('article') || question.includes('bbc')) {
      const newsBlock = context.match(/LATEST NEWS[\s\S]*$/)?.[0]?.trim();
      return newsBlock ? newsBlock : UNAVAILABLE_RESPONSE;
    }

    const matchingNews = getMatchingNewsLines(message, context);
    if (matchingNews.length > 0) {
      return `Matching dashboard news:\n${matchingNews.join('\n')}`;
    }

    return DASHBOARD_ONLY_RESPONSE;
  } catch (error) {
    console.error('Error generating dashboard response:', error);
    return UNAVAILABLE_RESPONSE;
  }
};

// Build context from dashboard data only. No external AI or internet data is used.
export const buildAIContext = (issData, astronauts, news) => {
  let context = '';

  if (issData) {
    context += '\nCURRENT ISS DATA:\n';
    context += `- Latitude: ${issData.latitude}\n`;
    context += `- Longitude: ${issData.longitude}\n`;
    context += `- Speed: ${Number(issData.speed || 0).toFixed(2)} km/h\n`;
    context += `- Location: ${issData.location || 'International Waters'}\n`;
  }

  const people = astronauts?.people || astronauts?.astronauts || [];
  const count = astronauts?.count ?? astronauts?.number ?? people.length;

  if (people.length > 0 || count > 0) {
    context += `\nASTRONAUTS IN SPACE: ${count}\n`;
    people.forEach(person => {
      context += `- ${person.name} (${person.craft || 'Unknown spacecraft'})\n`;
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

  return context || 'No dashboard data is currently loaded.';
};
