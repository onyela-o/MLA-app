# Dockerfile

FROM python:3.12.10-slim

ENV PYTHONPATH=/app/src

WORKDIR /app

COPY . .

RUN pip install --no-cache-dir -r requirements.txt

EXPOSE 6000

CMD ["uvicorn", "analytics.app:app", "--host", "0.0.0.0", "--port", "5050"]
