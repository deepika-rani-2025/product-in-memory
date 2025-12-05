require('dotenv').config();
const express = require('express');
const connectDB = require('./app/config/db');

const app = express();

//connect to database
connectDB();

// Middleware to parse JSON requests
app.use(express.json());


// Routes
const memoryRoutes = require('./app/router/memoryRoute');
app.use('/api', memoryRoutes);

const productRoutes = require('./app/router/productRoute');
app.use('/api', productRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
