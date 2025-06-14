// otel.js
import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { ConsoleSpanExporter } from '@opentelemetry/sdk-trace-base';
import { Resource } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';

// Optional: Define the resource for this service
const resource = new Resource({
  [SemanticResourceAttributes.SERVICE_NAME]: 'my-browser-app',
});

const provider = new WebTracerProvider({ resource });

const exporter = new OTLPTraceExporter({
  url: 'http://localhost:4318/v1/traces', // Replace with your actual collector endpoint
});

provider.addSpanProcessor(new SimpleSpanProcessor(exporter));

// Optional: also log spans to console
provider.addSpanProcessor(new SimpleSpanProcessor(new ConsoleSpanExporter()));

provider.register();

// Optional: Auto-instrumentation
registerInstrumentations({
  tracerProvider: provider,
  instrumentations: [],
});

// Export a tracer for use elsewhere
export const tracer = provider.getTracer('my-browser-app');


