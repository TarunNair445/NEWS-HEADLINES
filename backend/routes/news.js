const express = require('express');
const { Op } = require('sequelize');
const { News } = require('../models/News');
const { authenticate } = require('../middleware/auth');
const { fetchAndStoreForDate } = require('../services/newsService');

const router = express.Router();

router.get('/', authenticate(), async (req, res) => {
	const date = req.query.date; // YYYY-MM-DD
	if (!date) return res.status(400).json({ error: 'date query param required YYYY-MM-DD' });
	let items = await News.findAll({
		where: { publishedDate: date },
		order: [['createdAt', 'DESC']],
	});

	// Optional auto-fetch when DB has no items for that date
	const shouldAutoFetch = String(process.env.AUTO_FETCH_ON_MISS || '').toLowerCase() === 'true';
	if (shouldAutoFetch && items.length === 0) {
		try {
			await fetchAndStoreForDate(date);
			items = await News.findAll({
				where: { publishedDate: date },
				order: [['createdAt', 'DESC']],
			});
		} catch (e) {
			// If fetch fails, still return whatever we had (empty) with an error hint
			return res.status(502).json({ error: 'Failed to fetch headlines for date' });
		}
	}

	return res.json(items);
});

module.exports = router;


