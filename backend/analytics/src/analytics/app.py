import strawberry
from fastapi import FastAPI
from strawberry.fastapi import GraphQLRouter
from prometheus_fastapi_instrumentator import Instrumentator
from opentelemetry import trace
from opentelemetry.exporter.otlp.proto.grpc.trace_exporter import OTLPSpanExporter
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor
from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor
from analytics.schema import Mutation, Query


trace.set_tracer_provider(TracerProvider())
tracer = trace.get_tracer(__name__)
span_processor = BatchSpanProcessor(OTLPSpanExporter(endpoint="http://otel-collector:4317", insecure=True))
trace.get_tracer_provider().add_span_processor(span_processor)

app = FastAPI()

# Create a Strawberry schema
schema = strawberry.Schema(query=Query, mutation=Mutation)

# Create a GraphQL router
graphql_app = GraphQLRouter(schema)

app.include_router(graphql_app, prefix="/graphql")

resource = Resource(attributes={SERVICE_NAME: "analytics"})
trace.set_tracer_provider(TracerProvider(resource=resource))
trace.get_tracer_provider().add_span_processor(
    BatchSpanProcessor(OTLPSpanExporter(endpoint="http://otel-collector:4317", insecure=True))
)

Instrumentator().instrument(app).expose(app)

FastAPIInstrumentor.instrument_app(app)
