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
const College = require('./models/College');

const app = express();

// Use port from env or default
const PORT = process.env.PORT || 3800;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(async () => {
    console.log('✅ Database connected successfully.');

    // Automatically import CSV if collection is empty
    const collegeCount = await College.countDocuments();
    if (collegeCount === 0) {
        console.log('📂 No colleges found. Importing CSV data...');
        await importData();
        console.log('✅ CSV import finished.');
    } else {
        console.log(`📂 Colleges collection already populated with ${collegeCount} records.`);
    }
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
