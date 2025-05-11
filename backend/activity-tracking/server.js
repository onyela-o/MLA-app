const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const config = require('./config.json');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5300;
const mongoUri = process.env.MONGODB_URI || config.mongoUri;
const mongoDb = process.env.MONGODB_DB || config.mongoDb;

// Middleware setup
app.use(cors());
app.use(express.json());

const fullUri = `${mongoUri}/${mongoDb}?authSource=admin`;

// MongoDB connection
console.log(`Connecting to Mongo URI: ${mongoUri}/${mongoDb}`);
mongoose
  .connect(fullUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB database connection established successfully'))
  .catch((error) => console.error('MongoDB connection error:', error));

const connection = mongoose.connection;
mongoose.connection.once('open', () => {
  console.log(`Test admin new Mongoose connected to DB: ${mongoose.connection.name}`);
});

// Event listener for MongoDB connection errors
connection.on('error', (error) => {
  console.error('MongoDB connection error:', error);
});

// Routes
const exercisesRouter = require('./routes/exercises');
app.use('/exercises', exercisesRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on this port: ${port}`);
});

module.exports = app;
