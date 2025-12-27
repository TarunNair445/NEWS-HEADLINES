const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');

// Load environment variables before importing modules that use them
dotenv.config();

const { sequelize } = require('./config/database');
const bcrypt = require('bcrypt');
const { User } = require('./models/User');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const newsRoutes = require('./routes/news');
const { startDailyJob } = require('./cron/daily');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
	return res.json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/news', newsRoutes);

const PORT = process.env.PORT || 4000;

async function start() {
	try {
		await sequelize.authenticate();
		await sequelize.sync();

		// Optionally bootstrap an admin user for first-time setup (dev-only convenience)
		async function bootstrapAdmin() {
			const email = process.env.BOOTSTRAP_ADMIN_EMAIL;
			const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
			if (!email || !password) return;
			const existing = await User.findOne({ where: { email } });
			if (existing) {
				let changed = false;
				if (existing.role !== 'admin') { existing.role = 'admin'; changed = true; }
				if (existing.status !== 'approved') { existing.status = 'approved'; changed = true; }
				if (changed) await existing.save();
				return;
			}
			const passwordHash = await bcrypt.hash(password, 10);
			await User.create({ email, passwordHash, role: 'admin', status: 'approved' });
		}

		await bootstrapAdmin();
		startDailyJob();
		app.listen(PORT, () => {
			console.log(`Backend server listening on http://localhost:${PORT}`);
		});
	} catch (e) {
		console.error('Failed to start server:', e.message);
		process.exit(1);
	}
}

start();


