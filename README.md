# Paceful

[![Build Status](https://github.com/hibs28/MLA-app/actions/workflows/update-auth-readme.yml/badge.svg)](https://github.com/hibs28/MLA-app/actions/workflows/update-auth-readme.yml)
![Java](https://img.shields.io/badge/java-21-red?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-blue.svg?logo=spring&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

**Last Updated Commit:** `[automatically updated commit hash]`
**Version:** `[automatically updated version]`

[Project Documentation Link](https://www.notion.so/Fitness-Tracker-App-1d7cb210c05880aba968f5f8c0e817f7?source=copy_link)

The system is designed to be a simple and user-friendly fitness tracker application. It will allow users to track their workouts, set goals, and monitor their progress.

![App Screenshot](screenshots/login_page.png)

## System Overview

![System Overview Design](screenshots/SOA_V1.jpg)

This diagram outlines the architecture of the Fitness Tracker App. Users interact with the system through **Client** applications, including a **Website** and a **Mobile App**. All client requests are routed through an **API Gateway**, which integrates with **Firebase** for OAuth token verification.

The core of the system is comprised of several **Backend Services**. An **Auth Service** handles authentication. For authenticated users, dedicated services manage different functionalities: a **Profile Service**, **Image Service** (which integrates with **Cloudinary** for cloud storage), **Activity Finder**, **Analytics Service**, and **Activity Tracker**.

These backend services interact with various **Databases**: NoSQL databases are used for the Auth, Profile, Image, and Analytics services, while a SQL (Postgres) database is used for the Activity Finder. The system also leverages **External APIs** such as **Google Maps** (for the Activity Finder) and the **Fitbit API** (likely for the Activity Tracker).

> **Note:** For detailed information on each service, please refer to their individual README files linked in the ["Running Locally in Github Codespaces"](#spinning-up-a-single-service) section.

---
## Current Features
- Registration and Login either through email or Google SSO (Single sign on)
- Add/Update/Delete an activity
- See current and past activities (visual graphs / list)
- Find activities
- User Profile Management
- Profile Image Upload
- Streaks & badges
- Wearable Integration (Fitbit API)
- Customisable Themes
    - Light/Dark Mode
    - High Contrast Mode
- Accessibility
    - Screen reader
    - High Contrast Mode
    - Keyboard Navigation

## Prerequisites

- Node.js
- MongoDB
- npm or yarn
- Python FastAPI
- Java 21
- Gradle
- Spring Boot 3.2.0
- GraphQL
- Docker

## Running Locally in Github Codespaces

#### Starting a new Devcontainer

1. Click on "Code"
2. Switch to the "Codespaces" tab
3. Create new Codespace from main
<img src="screenshots/codespaces.png" width="300"/>


4. Open Codespace in VS code for best experience:
<img src="screenshots/codespaces2.png" width="300"/>


Walktrough:

https://docs.github.com/en/codespaces/developing-in-a-codespace/using-github-codespaces-in-visual-studio-code


#### Check needed packages are installed:
```sh
sh .devcontainer/check-installation.sh 
```

expected output:

```
Checking installations...
node is /usr/local/bin/node
node is installed with version: v18.16.0
npm is /usr/local/bin/npm
npm is installed with version: 9.5.1
python3 is /usr/bin/python3
python3 is installed with version: Python 3.9.2
pip3 is /usr/bin/pip3
pip3 is installed with version: pip 20.3.4 from /usr/lib/python3/dist-packages/pip (python 3.9)
gradle is /usr/bin/gradle
gradle is installed with version: 
------------------------------------------------------------
Gradle 4.4.1
------------------------------------------------------------
......
Done checking installations.
```

### Building entire project with Docker (+ starting containers up)
```bash
docker-compose up --build
```

### Start existing containers (no rebuild of images)
```bash
docker-compose up
```

### Spinning up a single service
Please refer to the individual service documentation for how to start it.
- [Activity Finder Service](backend/activityfinder/README.md)
- [Activity Tracking Service](./backend/activity-tracker/README.md)
- [Analytics Service](backend/analytics/README.md)
- [Authentication Service](backend/authservice/README.md)
- [Image Service](backend/imageservice/README.md)
- [Frontend Service](backend/frontend/README.md)
- [Nginx Service](backend/nginx/README.md)
- [Profile Service](backend/profileservice/README.md)

## Deployment
The application is containerised using Docker and some of the backend services are deployed in Google CLoud PLatform (GCP) and the frontend is deployed in Firebase. Currently are in work in progress, more details in the [notion page](https://www.notion.so/Fitness-Tracker-App-1d7cb210c05880aba968f5f8c0e817f7?source=copy_link#1d7cb210c05880eda6c5e5e57249a584).

