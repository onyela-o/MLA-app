import strawberry
from fastapi import FastAPI
from strawberry.fastapi import GraphQLRouter
from prometheus_fastapi_instrumentator import Instrumentator

from opentelemetry.instrumentation.fastapi import FastAPIInstrumentor

from analytics.schema import Mutation, Query
from analytics.tracing import tracer


app = FastAPI()

schema = strawberry.Schema(query=Query, mutation=Mutation)
graphql_app = GraphQLRouter(schema)
app.include_router(graphql_app, prefix="/graphql")

FastAPIInstrumentor.instrument_app(app) # instrument fastapi

Instrumentator().instrument(app).expose(app) # and expose the prometheus metrics



