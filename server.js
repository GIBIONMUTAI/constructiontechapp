// server.js
require('dotenv').config();
const express = require('express');
require('./db'); // This initializes the database connection

const app = express();
const port = process.env.PORT || 5000;

// Import modular routes
const userRoutes = require('./routes/userRoutes');
const projectRoutes = require('./routes/projectRoutes');
const bidRoutes = require('./routes/bidRoutes');
const milestoneRoutes = require('./routes/milestoneRoutes');

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Mount the routers
app.use('/users', userRoutes);
app.use('/projects', projectRoutes);
app.use('/bids', bidRoutes);
app.use('/milestones', milestoneRoutes);

// Server Start
app.listen(port, () => {
    console.log(`Construction Tech API listening at http://localhost:${port}`);
});