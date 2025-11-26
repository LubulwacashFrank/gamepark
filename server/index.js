const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
const parksRouter = require('./routes/parks');
const animalsRouter = require('./routes/animals');
const touristsRouter = require('./routes/tourists');
const bookingsRouter = require('./routes/bookings');
const guidesRouter = require('./routes/guides');
const uploadRouter = require('./routes/upload');

app.use('/api/parks', parksRouter);
app.use('/api/animals', animalsRouter);
app.use('/api/tourists', touristsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/guides', guidesRouter);
app.use('/api/upload', uploadRouter);

app.get('/', (req, res) => {
  res.send('Game Park Management API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
