const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI);
let db;

const connectDB = async () => {
	await client.connect();
	db = client.db(process.env.DB_NAME);
	console.log(`Connected to MongoDB (db: ${process.env.DB_NAME})`);
};

const getDb = () => {
	if (!db) throw new Error("DB not connected. Call connectDB() first");
	return db;
};

module.exports = { connectDB, getDb, client };
