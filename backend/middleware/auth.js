const jwt = require('jsonwebtoken');

function authenticate(requiredRole = null) {
	return (req, res, next) => {
		const authHeader = req.headers.authorization || '';
		const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
		if (!token) return res.status(401).json({ error: 'Missing token' });

		try {
			const payload = jwt.verify(token, process.env.JWT_SECRET);
			req.user = payload;
			if (requiredRole && payload.role !== requiredRole) {
				return res.status(403).json({ error: 'Forbidden' });
			}
			return next();
		} catch (err) {
			return res.status(401).json({ error: 'Invalid token' });
		}
	};
}

module.exports = { authenticate };


