# 🏃 Activity Tracking Service

This service manages user exercise data and integrates with the Fitbit API to track physical activity, sleep, and goals.

It enables users to add, edit, delete and fetch exercises as well as connecting with their FitBit accounts and getting their FitBit data.
Recording of this functionality from the front-end is below:

<video width="640" height="360" controls>
  <source src="../../frontend/public/activity-tracking-demo2.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

🎥 [Click here to watch the video](.activity-tracking-demo.mp4)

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
   Start the server using Docker.  
   Remember: the service does not auto-reload. Restart the container if you make code changes.

```
docker restart mla-app-activity-tracking-1
```

That’s it — the service should now be ready to use.

4. **To run tests**

- **Run unit tests with Jest**

  ```bash
  npm run test
  ```

- **Open Cypress test runner**

  ```bash
  npm run cy:open
  ```

- **Run Cypress tests headlessly**

  ```bash
  npm run cy:run
  ```

- **Run BDD tests using Cucumber.js**

  ```bash
  npm run bdd
  ```

5. ** To run Prettier **

- **Format all files with Prettier**

  ```bash
  npm run format
  ```

- **Check if files are correctly formatted**

  ```bash
  npm run format:check
  ```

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
