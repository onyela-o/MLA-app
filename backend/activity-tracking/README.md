# 🏃 Activity Tracking Service

This service manages user exercise data and integrates with the Fitbit API to track physical activity, sleep, and goals.

---

## 🧱 Tech Stack

- **Node.js**
- **Express**
- **MongoDB (via Mongoose)**

---

## 🚀 Getting Up and Running

1. **Install dependencies**  
   Use your preferred package manager (e.g. npm or Yarn) to install the required packages.

```bash
npm install
```

2. **Set up your environment**  
   Create a `.env` file using `.env.example` as a template.

```
cp .env.example .env
```

You'll need to fill in your Fitbit credentials such as `CLIENT_ID`, `CLIENT_SECRET`. These can be found in GCP Secret Manager or you can message Onyela.

3. **Start the service**  
   Start the server using your chosen method (e.g. locally or via Docker).  
   If running in Docker, remember: the service does not auto-reload. Restart the container if you make code changes.

```
docker restart mla-app-activity-tracking-1
```

That’s it — the service should now be ready to use.

---

## Technical Details

## 🗂 Exercise Model Schema

Each exercise entry includes:

username – who logged the exercise

exerciseType – the kind of activity (e.g. Running, Yoga)

description – additional details

duration – time in minutes (must be a positive integer)

date – when the exercise happened

Timestamps are automatically recorded.

## 📡 API Endpoints

See the [API Endpoints Documentation](README-endpoints.md) and [FitBit Endpoints Documentation](README-fitbit-endpoints.md) for more details.
