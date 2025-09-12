const csv = require('csvtojson');
const path = require('path');
const College = require('../models/College');

const importData = async () => {
    try {
        const collegeCount = await College.countDocuments();
        if (collegeCount === 0) {
            console.log('No colleges found. Importing data from CSV...');

            // Absolute path to CSV
            const csvFilePath = path.join(__dirname, 'data', 'engineering colleges in India.csv');

            const jsonObj = await csv().fromFile(csvFilePath);
            await College.insertMany(jsonObj);

            console.log('✅ Data imported successfully.');
        } else {
            console.log(`Database already contains ${collegeCount} colleges.`);
        }
    } catch (err) {
        console.error('❌ Error importing data:', err);
    }
};

module.exports = importData;
