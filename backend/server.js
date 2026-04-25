require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const uri = process.env.MONGO_URI;

mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
})
    .then(() => {
        console.log("MongoDB Atlas connected successfully");
    })
    .catch((err) => {
        console.error("--- DATABASE CONNECTION FAILED ---");

        if (err.message.includes('bad auth')) {
            console.error("Error: Authentication Failed. Check your Username and Password in .env file.");
        } else if (err.message.includes('bad IP')) {
            console.error("Error: IP Address not whitelisted. Check MongoDB Atlas Network Access.");
        } else if (err.message.includes('querySrv')) {
            console.error("Error: Network Issue. Check your internet or DNS settings.");
        } else {
            console.error("Error Details:", err.message);
        }

        console.error("----------------------------------");
    });

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/enroll', require('./routes/enrollRoutes'));
app.use('/api/lessons', require('./routes/lessonRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});