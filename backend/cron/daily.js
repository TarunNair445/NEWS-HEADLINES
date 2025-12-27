const cron = require('node-cron');
const { fetchAndStoreForDate } = require('../services/newsService');

function startDailyJob() {
	// Run every day at 06:00 server time
	cron.schedule('0 6 * * *', async () => {
		const today = new Date();
		const iso = today.toISOString().slice(0, 10);
		try {
			await fetchAndStoreForDate(iso);
			console.log(`[cron] Fetched news for ${iso}`);
		} catch (e) {
			console.error('[cron] Failed news fetch', e.message);
		}
	});
}

module.exports = { startDailyJob };


