from sqlalchemy import Table, Column, Integer, String, MetaData

metadata = MetaData()

activities = Table(
    "activities",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("name", String, nullable=False),
    Column("type", String, nullable=False),
    Column("duration", Integer),
    Column("location", String)
)