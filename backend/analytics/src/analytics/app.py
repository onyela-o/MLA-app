import strawberry
from fastapi import FastAPI
from strawberry.fastapi import GraphQLRouter

from analytics.schema import Query, Mutation


app = FastAPI()

# Create a Strawberry schema
schema = strawberry.Schema(query=Query, mutation=Mutation)

# Create a GraphQL router
graphql_app = GraphQLRouter(schema)

app.include_router(graphql_app, prefix="/graphql")
