require('./tracing');

const express = require('express');
const axios = require('axios');
const { trace, context, propagation } = require('@opentelemetry/api');
const cors = require('cors');
const mongoose = require('mongoose');
const config = require('./config.json');
const promClient = require('prom-client');
require('dotenv').config();

const app = express();
const tracer = trace.getTracer('activity-tracking');
const port = process.env.PORT || 5300;
const isTest = process.env.NODE_ENV === 'test';

const mongoUri = process.env.MONGODB_URI ||
                 (isTest ? config.test.mongoUri : config.mongoUri);

const mongoDb = process.env.MONGODB_DB ||
                (isTest ? config.test.mongoDb : config.mongoDb);



// Middleware setup
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  const currentSpan = trace.getSpan(context.active());
  if (currentSpan) {
    const traceId = currentSpan.spanContext().traceId;
    const spanId = currentSpan.spanContext().spanId;
    console.log(`➡️ Incoming request [${req.method} ${req.url}] - traceId: ${traceId}, spanId: ${spanId}`);
  }
  next();
});

const fullUri = `${mongoUri}/${mongoDb}?authSource=admin`

// MongoDB connection
console.log(`Connecting to Mongo URI: ${mongoUri}/${mongoDb}`)
mongoose
  .connect(fullUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB database connection established successfully"))
  .catch((error) => console.error("MongoDB connection error:", error));

const connection = mongoose.connection;
mongoose.connection.once('open', () => {
  console.log(`Test admin new Mongoose connected to DB: ${mongoose.connection.name}`);
});

// Event listener for MongoDB connection errors
connection.on('error', (error) => {
  console.error("MongoDB connection error:", error);
});

// Create a Registry to register the metrics
const register = new promClient.Registry();

// Enable the collection of default metrics
promClient.collectDefaultMetrics({ register });

// Add a route for the metrics endpoint
app.get('/metrics', async (req, res) => {
  try {
    // Retrieve metrics from the registry
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (err) {
    res.status(500).end(err);
  }
});

app.get('/activity', async (req, res) => {
  const span = tracer.startSpan('activity-handler');

  await context.with(trace.setSpan(context.active(), span), async () => {
    const headers = {};
    propagation.inject(context.active(), headers);

    try {
      span.addEvent('Calling authservice /status');
      const response = await axios.get('http://authservice:3000/status', { headers });
      span.setAttribute('authservice.status', response.status);
      res.json({ fromAuth: response.data });
    } catch (err) {
      span.recordException(err);
      span.setStatus({ code: 2, message: err.message });
      console.error('Authservice call failed:', err.message);
      res.status(500).send('Error contacting authservice');
    } finally {
      span.end();
    }
  });
});


//app.post('/collect-metrics', express.json(), (req, res) => {
  //console.log('Web Vitals received:', req.body);
  //res.sendStatus(204);
//});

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
  console.log(`Server is running on port: ${port}`);
});

module.exports = app;  