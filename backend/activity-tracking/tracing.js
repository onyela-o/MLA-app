const { NodeSDK } = require('@opentelemetry/sdk-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');
const { MongoDBInstrumentation } = require('@opentelemetry/instrumentation-mongodb');
const { HttpInstrumentation } = require('@opentelemetry/instrumentation-http');
const { ExpressInstrumentation } = require('@opentelemetry/instrumentation-express');

const {
  ConsoleSpanExporter,
  SimpleSpanProcessor,
  BatchSpanProcessor,
  MultiSpanProcessor,
} = require('@opentelemetry/sdk-trace-base');

const {
  resourceFromAttributes,
} = require('@opentelemetry/resources');
const {
  SEMRESATTRS_SERVICE_NAME,
  SEMRESATTRS_SERVICE_VERSION,
} = require('@opentelemetry/semantic-conventions');

// OTLP exporter for Jaeger via the Otwll Collector
const otlpExporter = new OTLPTraceExporter({
  url: 'http://otel-collector:4318/v1/traces',
});


const consoleExporter = new ConsoleSpanExporter();

const sdk = new NodeSDK({
  traceExporter: otlpExporter, // ensures OTLP exporter is active
  spanProcessor: new MultiSpanProcessor([
    new SimpleSpanProcessor(consoleExporter), 
    new BatchSpanProcessor(otlpExporter),      
  ]),
  resource: resourceFromAttributes({
    [SEMRESATTRS_SERVICE_NAME]: 'activity-tracking',
    [SEMRESATTRS_SERVICE_VERSION]: '1.0.0',
    'deployment.environment': 'development',
  }),
  instrumentations: [
    new HttpInstrumentation(),
    new ExpressInstrumentation(),
    new MongoDBInstrumentation(),
  ],
});

(async () => {
  try {
    await sdk.start();
    console.log('OpenTelemetry SDK started for activity-tracking');
  } catch (error) {
    console.error('Error starting OpenTelemetry SDK', error);
  }
})();

process.on('SIGTERM', () => {
  sdk.shutdown()
    .then(() => console.log('OpenTelemetry SDK shut down'))
    .catch((err) => console.error('Error shutting down OpenTelemetry SDK', err))
    .finally(() => process.exit(0));
});






