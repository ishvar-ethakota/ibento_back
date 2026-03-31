const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/events', require('./routes/events'));

const PORT = process.env.PORT || 5000;

if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected');
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => {
        console.log('MongoDB Connection Error: ', err);
        app.listen(PORT, () => console.log(`Server running on port ${PORT} (Without DB)`));
    });
} else {
    console.log('Warning: No MONGO_URI specified in .env. Server will run without DB connection.');
    app.listen(PORT, () => console.log(`Server running on port ${PORT} (Without DB)`));
}
