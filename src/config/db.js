const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const DB_NAME   = process.env.DB_NAME   || 'ecommerce-isil';

let db = null;

const conectarDB = async () => {
    const client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db(DB_NAME);
    console.log(`Conectado a MongoDB -> Base de datos: ${DB_NAME}`);
    return db;
};

const getDB = () => {
    if (!db) throw new Error('La base de datos no está conectada aún.');
    return db;
};

module.exports = { conectarDB, getDB };
