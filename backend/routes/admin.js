const express = require('express');
const { User } = require('../models/User');
const { authenticate } = require('../middleware/auth');
const { fetchAndStoreForDate } = require('../services/newsService');

const router = express.Router();

router.get('/users', authenticate('admin'), async (req, res) => {
	const users = await User.findAll({ attributes: ['id', 'email', 'role', 'status', 'createdAt'] });
	return res.json(users);
});

router.post('/users/:id/approve', authenticate('admin'), async (req, res) => {
	const { id } = req.params;
	const user = await User.findByPk(id);
	if (!user) return res.status(404).json({ error: 'User not found' });
	user.status = 'approved';
	await user.save();
	return res.json({ id: user.id, status: user.status });
});

router.post('/users/:id/block', authenticate('admin'), async (req, res) => {
	const { id } = req.params;
	const user = await User.findByPk(id);
	if (!user) return res.status(404).json({ error: 'User not found' });
	user.status = 'blocked';
	await user.save();
	return res.json({ id: user.id, status: user.status });
});

module.exports = router;

// Backfill news for a specific date: YYYY-MM-DD
router.post('/fetch', authenticate('admin'), async (req, res) => {
	const { date } = req.body;
	if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
		return res.status(400).json({ error: 'date (YYYY-MM-DD) required' });
	}
	try {
		const result = await fetchAndStoreForDate(date);
		return res.json({ ok: true, result });
	} catch (e) {
		return res.status(500).json({ error: 'Fetch failed' });
	}
});


