const axios = require('axios');
const { News } = require('../models/News');

async function fetchAndStoreForDate(dateIso) {
	const apiKey = process.env.NEWS_API_KEY;
	if (!apiKey) throw new Error('NEWS_API_KEY missing');
	
	const today = new Date().toISOString().slice(0, 10);
	const isToday = dateIso === today;
	
	let articles = [];
	
	if (isToday) {
		// For today, use top-headlines endpoint which provides current top headlines
		const url = 'https://newsapi.org/v2/top-headlines';
		const params = { 
			country: 'us', 
			pageSize: 50, 
			apiKey 
		};
		const resp = await axios.get(url, { params });
		articles = resp.data && resp.data.articles ? resp.data.articles : [];
	} else {
		// For historical dates, use /everything endpoint with date filtering
		// Note: NewsAPI free tier only provides articles from the last month
		const url = 'https://newsapi.org/v2/everything';
		
		// Set from and to to the same date to get news from that specific date
		const fromDate = `${dateIso}T00:00:00`;
		const toDate = `${dateIso}T23:59:59`;
		
		// Use a general query term - NewsAPI requires a q parameter
		// Using a broad term to get diverse news articles
		const query = 'news';
		
		const params = {
			q: query,
			from: fromDate,
			to: toDate,
			language: 'en',
			sortBy: 'publishedAt',
			pageSize: 50,
			apiKey
		};
		
		try {
			const resp = await axios.get(url, { params });
			articles = resp.data && resp.data.articles ? resp.data.articles : [];
		} catch (error) {
			// If the request fails (e.g., date too old for free tier), return empty
			console.warn(`Failed to fetch news for ${dateIso}:`, error.message);
			articles = [];
		}
	}
	
	let storedCount = 0;
	for (const a of articles) {
		if (!a.title || !a.source || !a.source.name || !a.url) continue;
		
		// Use the article's publishedAt date if available, otherwise use the requested date
		let articleDate = dateIso;
		if (a.publishedAt) {
			// Extract date from publishedAt (format: YYYY-MM-DDTHH:MM:SSZ)
			const publishedDate = new Date(a.publishedAt);
			articleDate = publishedDate.toISOString().slice(0, 10);
		}
		
		// Only store articles that match the requested date
		if (articleDate === dateIso) {
			try {
				await News.create({
					title: a.title.trim(),
					source: a.source.name.trim(),
					url: a.url,
					publishedDate: articleDate,
				});
				storedCount++;
			} catch (e) {
				// ignore duplicates due to unique index
			}
		}
	}
	return { stored: storedCount };
}

module.exports = { fetchAndStoreForDate };


