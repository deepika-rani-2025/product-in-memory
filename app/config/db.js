require('dotenv').config();
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
process.env.DEBUG = 'mongodb-memory-server:*';

const connectDB = async () => {
    try {
    let conn;

    if (process.env.NODE_ENV === 'test' || process.env.NODE_ENV === 'development') {
        // connect to mongoDB in-memory server
        const mongoserver = await MongoMemoryServer.create({
            binary: {
                version: '4.2.0',
            }
        });
        const mongoUri = mongoserver.getUri();

        conn = await mongoose.connect(mongoUri);

        console.log('MongoDB In-Memory Server connected');
    } else {
        // connect to real mongoDB server
        conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Server connected');
    }

    return conn;
  } catch (err) {
    console.error('Error connecting to database:', err);
    throw err;
  } 
};

module.exports = connectDB;