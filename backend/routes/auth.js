const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models/User');

const router = express.Router();

router.post('/signup', async (req, res) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
		const existing = await User.findOne({ where: { email } });
		if (existing) return res.status(409).json({ error: 'Email already exists' });
		const passwordHash = await bcrypt.hash(password, 10);
		const user = await User.create({ email, passwordHash });
		return res.status(201).json({ id: user.id, email: user.email, status: user.status });
	} catch (err) {
		return res.status(500).json({ error: 'Signup failed' });
	}
});

router.post('/login', async (req, res) => {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ where: { email } });
		if (!user) return res.status(401).json({ error: 'Invalid credentials' });
		if (user.status !== 'approved') return res.status(403).json({ error: 'Account not approved' });
		const ok = await bcrypt.compare(password, user.passwordHash);
		if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
		const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
		return res.json({ token });
	} catch (err) {
		return res.status(500).json({ error: 'Login failed' });
	}
});

module.exports = router;


