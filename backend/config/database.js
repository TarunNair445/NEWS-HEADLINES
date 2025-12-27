const { Sequelize } = require('sequelize');

const {
	DB_HOST = 'localhost',
	DB_PORT = '5432',
	DB_NAME = 'newsdb',
	DB_USER = 'postgres',
	DB_PASSWORD = 'postgres',
} = process.env;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
	host: DB_HOST,
	dialect: 'postgres',
	port: Number(DB_PORT),
	logging: false,
});

module.exports = { sequelize };


