require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const importData = require('./utils/importData');
const authRoutes = require('./routes/auth');
const collegesRoutes = require('./routes/colleges');

const app = express();

const PORT = process.env.PORT || 3800;

app.use(cors());
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, 'frontend')));

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(async () => {
        console.log('Database connected successfully.');
        await importData();
    })
    .catch(err => {
        console.error('Database connection error:', err);
    });

// Use correct routers here
app.use('/auth', authRoutes);
app.use('/colleges', collegesRoutes);

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

app.get('/', (req, res) => {
    res.send('CollegePicker backend is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
