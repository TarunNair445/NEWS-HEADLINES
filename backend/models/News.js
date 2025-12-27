const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class News extends Model {}

News.init(
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
		},
		title: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		source: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		url: {
			type: DataTypes.TEXT,
			allowNull: false,
			validate: { isUrl: true },
		},
		publishedDate: {
			type: DataTypes.DATEONLY,
			allowNull: false,
		},
	},
	{
		sequelize,
		modelName: 'News',
		tableName: 'news',
		indexes: [
			{ fields: ['publishedDate'] },
			{ unique: true, fields: ['title', 'source', 'publishedDate'] },
		],
	}
);

module.exports = { News };


