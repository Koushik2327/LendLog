const { MongoClient } = require("mongodb");

const url = process.env.MONGO_URI;

const client = new MongoClient(url);

let db;

async function connectDB() {
    await client.connect();

    db = client.db("lendlog");

    console.log("MongoDB Atlas connected successfully");
}

function getDB() {
    return db;
}

module.exports = { connectDB, getDB };