import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';
import { registerInstrumentations } from '@opentelemetry/instrumentation';


const resource = resourceFromAttributes({
  [SemanticResourceAttributes.SERVICE_NAME]: 'my-react-app',
});


const provider = new WebTracerProvider({ resource });


const exporter = new OTLPTraceExporter({
  url: 'http://localhost:4318/v1/traces', 
});


provider.addSpanProcessor(new SimpleSpanProcessor(exporter));


provider.register();


registerInstrumentations({
  tracerProvider: provider,
  instrumentations: [],
});


export const tracer = provider.getTracer('my-react-app');




