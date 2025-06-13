const { NodeSDK } = require('@opentelemetry/sdk-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');
const { HttpInstrumentation } = require('@opentelemetry/instrumentation-http');
const { ExpressInstrumentation } = require('@opentelemetry/instrumentation-express');

const {
  detectResources,
  envDetector,
  processDetector,
  resourceFromAttributes,
} = require('@opentelemetry/resources');

const {
  SEMRESATTRS_SERVICE_NAME,
  SEMRESATTRS_SERVICE_VERSION,
} = require('@opentelemetry/semantic-conventions');

(async () => {

  const auto = await detectResources({ detectors: [envDetector, processDetector] });

 
  const custom = resourceFromAttributes({
    [SEMRESATTRS_SERVICE_NAME]: 'activity-tracking',
    [SEMRESATTRS_SERVICE_VERSION]: '1.0.0',
    'deployment.environment': 'development',
  });

  const sdk = new NodeSDK({
    traceExporter: new OTLPTraceExporter({
      url: 'http://otel-collector:4318/v1/traces',
    }),
    resource: auto.merge(custom),          
    instrumentations: [
      new HttpInstrumentation(),
      new ExpressInstrumentation(),
    ],
  });

  await sdk.start();
  console.log('OpenTelemetry tracing initialized');
})();





