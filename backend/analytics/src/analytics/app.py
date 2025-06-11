import strawberry
from fastapi import FastAPI
from strawberry.fastapi import GraphQLRouter
from fastapi import FastAPI
from prometheus_fastapi_instrumentator import Instrumentator

from analytics.schema import Mutation, Query


app = FastAPI()

# Create a Strawberry schema
schema = strawberry.Schema(query=Query, mutation=Mutation)

# Create a GraphQL router
graphql_app = GraphQLRouter(schema)

app.include_router(graphql_app, prefix="/graphql")

Instrumentator().instrument(app).expose(app)
