const express = require('express');
const client = require('prom-client');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const vitals = {
  LCP: new client.Gauge({ name: 'frontend_lcp', help: 'Largest Contentful Paint', registers: [register] }),
  FID: new client.Gauge({ name: 'frontend_fid', help: 'First Input Delay', registers: [register] }),
  CLS: new client.Gauge({ name: 'frontend_cls', help: 'Cumulative Layout Shift', registers: [register] }),
  FCP: new client.Gauge({ name: 'frontend_fcp', help: 'First Contentful Paint', registers: [register] }),
  TTFB: new client.Gauge({ name: 'frontend_ttfb', help: 'Time to First Byte', registers: [register] }),
};

app.post('/collect-metrics', (req, res) => {
  const { name, value } = req.body;
  if (vitals[name]) {
    vitals[name].set(value);
    res.status(200).send('OK');
  } else {
    res.status(400).send('Unsupported metric');
  }
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(9100, () => {
  console.log('Frontend metrics server running on http://localhost:9100/metrics');
});
