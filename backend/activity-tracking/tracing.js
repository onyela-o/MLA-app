const { NodeSDK } = require('@opentelemetry/sdk-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-grpc');
const { ExpressInstrumentation } = require('@opentelemetry/instrumentation-express');
const { HttpInstrumentation } = require('@opentelemetry/instrumentation-http');

const {
  detectResources,
  envDetector,
  processDetector,
} = require('@opentelemetry/resources');
const { Resource } = require('@opentelemetry/resources'); 

const { SemanticResourceAttributes } = require('@opentelemetry/semantic-conventions');

(async () => {

  const detectedResources = await detectResources({
    detectors: [envDetector, processDetector],
  });


  const customAttributes = {
    [SemanticResourceAttributes.SERVICE_NAME]: 'activity-tracking',
    [SemanticResourceAttributes.SERVICE_VERSION]: '1.0.0',
    'deployment.environment': 'development',
  };

  const resource = detectedResources.merge(
    new Resource(customAttributes)
  );


  const sdk = new NodeSDK({
    traceExporter: new OTLPTraceExporter({
      url: 'http://otel-collector:4317',
    }),
    resource,
    instrumentations: [
      new HttpInstrumentation(),
      new ExpressInstrumentation(),
    ],
  });

  sdk.start()
    .then(() => {
      console.log('OpenTelemetry tracing initialized');
    })
    .catch((error) => {
      console.error('Error initializing OpenTelemetry SDK:', error);
    });


  process.on('SIGTERM', () => {
    sdk.shutdown()
      .then(() => console.log('OpenTelemetry tracing terminated'))
      .catch((err) => console.error('Error during OpenTelemetry shutdown', err))
      .finally(() => process.exit(0));
  });
})();


