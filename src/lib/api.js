// API configuration

// ISS APIs
export const fetchISSLocation = async () => {
    const response = await fetch('http://api.open-notify.org/iss-now.json');
    if (!response.ok) throw new Error('Failed to fetch ISS location');
    return response.json();
};

export const fetchAstronauts = async () => {
    const response = await fetch('http://api.open-notify.org/astros.json');
    if (!response.ok) throw new Error('Failed to fetch astronauts');
    return response.json();
};

// OpenCage Geocoding API for reverse geocoding to find nearest place
// But we'll try something simpler like Nominatim to avoid API keys if possible,
// or just use BigDataCloud free API
export const fetchNearestPlace = async (lat, lon) => {
    try {
        const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
        const data = await response.json();
        return data.city || data.locality || data.principalSubdivision || data.countryName || 'Ocean / Uncharted';
    } catch (error) {
        console.error('Error fetching place:', error);
        return 'Unknown Location';
    }
};

// News API
export const fetchNews = async (category = 'general') => {
    // Check cache first
    const cacheKey = `news_${category}`;
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
        const parsed = JSON.parse(cachedData);
        // valid for 15 minutes
        if (Date.now() - parsed.timestamp < 15 * 60 * 1000) {
            return parsed.data;
        }
    }

    const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
    // If the user hasn't provided a NewsAPI key, we might mock it or try something else.
    // We'll use GNews as fallback if NewsAPI fails, or use eventregistry as suggested in prompt
    // The prompt mentions testing multiple.

    if (!API_KEY) {
        console.warn("No News API Key provided!");
        throw new Error('News API Key is missing. Please add it to your .env file.');
    }

    // The prompt mentions Event Registry link: 
    // https://eventregistry.org/api/v1/event/getBreakingEvents?breakingEventsMinBreakingScore=0.2&apiKey=YOUR_API_KEY
    // or traditional NewsAPI: https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}
    // Let's use NewsAPI because it's standard.
    const response = await fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=10&apiKey=${API_KEY}`);

    if (!response.ok) {
        // If NewsAPI fails (e.g. from localhost usage which NewsAPI restricts now for free tier sometimes),
        // We will attempt to use MediaStack or another fallback. EventRegistry is also tricky with CORS sometimes.
        throw new Error(`Failed to fetch news. Status: ${response.status}`);
    }

    const data = await response.json();
    const articles = data.articles.filter(a => a.title && a.title !== '[Removed]');

    // Save to cache
    localStorage.setItem(cacheKey, JSON.stringify({
        timestamp: Date.now(),
        data: articles
    }));

    return articles;
};
