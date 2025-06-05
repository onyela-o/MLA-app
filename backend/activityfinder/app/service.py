import json
from pathlib import Path
from .models import Activity

def get_activities():
    data_path = Path(__file__).parent.parent / "data" / "activities.json"
    with open(data_path) as f:
        activities_data = json.load(f)
    return [Activity(**a) for a in activities_data]