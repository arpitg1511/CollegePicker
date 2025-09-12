// Load environment variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

// Import routes and utils
const importData = require('./utils/importData');
const authRoutes = require('./routes/auth');
const collegesRoutes = require('./routes/colleges');

const app = express();

// Use port from env or default
const PORT = process.env.PORT || 3800;

// Middleware
app.use(cors());
app.use(express.json()); // Replaces body-parser
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(async () => {
        console.log('✅ Database connected successfully.');
        // Optional: Run importData() only once manually, then comment out for production
        // await importData();
    })
    .catch(err => {
        console.error('❌ Database connection error:', err);
    });

// API routes
app.use('/auth', authRoutes);
app.use('/colleges', collegesRoutes);

// Serve frontend static files
app.use(express.static(path.join(__dirname, 'frontend')));

// Catch-all route to serve frontend for any non-API requests
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
