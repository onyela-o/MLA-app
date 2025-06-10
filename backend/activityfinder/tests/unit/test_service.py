from app.models import Activity
from app.service import search_activities

class FakeQuery:
    def __init__(self, data):
        self.data = data

    def filter(self, *args):
        return self

    def all(self):
        return self.data

class FakeSession:
    def query(self, model):
        return FakeQuery([Activity(title="Yoga", category="yoga")])

def test_search_returns_results():
    db = FakeSession()
    results = search_activities(db, category="yoga")
    assert len(results) == 1
    assert results[0].title == "Yoga"
