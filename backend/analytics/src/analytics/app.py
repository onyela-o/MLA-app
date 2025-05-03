import strawberry
import uvicorn
from fastapi import FastAPI
from analytics.schema import Query
from strawberry.fastapi import GraphQLRouter

app = FastAPI()

# Create a Strawberry schema
schema = strawberry.Schema(query=Query)

# Create a GraphQL router
graphql_app = GraphQLRouter(schema)

app.include_router(graphql_app, prefix="/graphql")