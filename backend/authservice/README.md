# Authentication Service (authservice)

[![Build Status](https://github.com/hibs28/MLA-app/actions/workflows/update-auth-readme.yml/badge.svg)](https://github.com/hibs28/MLA-app/actions/workflows/update-auth-readme.yml)
![Java](https://img.shields.io/badge/java-21-red?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-blue.svg?logo=spring&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

**Last Updated Commit:** `[automatically updated commit hash]`
**Version:** `[automatically updated version]`

## Overview
This Spring Boot application functions as a dedicated authentication and user management service. It integrates with **Firebase Authentication** to handle secure user sign-up and sign-in processes, while maintaining an internal record of users in a **MongoDB** database.

The core purpose of this service is to:

* **Leverage Firebase for robust authentication:** It relies on Firebase to verify user credentials and provide a unique Firebase User ID (UID).
* **Synchronize user data:** When a user successfully authenticates via Firebase, this service ensures a corresponding user record exists in its MongoDB database. This allows the application to store and manage custom user-specific data (e.g., roles, onboarding status) beyond what Firebase provides directly. 
* **Provide authenticated user data:** It offers a secure API endpoint (`/api/auth/me`) that, after validating a Firebase ID token, returns the authenticated user's profile information from the internal database. This endpoint can also differentiate between initial sign-ups and subsequent logins to manage user data synchronization effectively.

Essentially, this service acts as a secure bridge, combining the power of Firebase's authentication capabilities with the flexibility of a custom user data store in MongoDB.

## Prerequisites
To build and run this project, you'll need the following software installed on your system:

### Java Development Kit (JDK) 21

**Description**: This project is configured to use Java 21.

**Download**: [Oracle JDK](https://www.oracle.com/uk/java/technologies/downloads/#java21) or [Adoptium Temurin (OpenJDK)](https://adoptium.net/en-GB/temurin/releases)

**Verification**:

```Bash
java -version
javac -version
```
### Gradle (Optional, but good to verify the wrapper)

**Description**: The project uses the Gradle Wrapper, which automatically downloads the correct Gradle version. You don't typically need a global installation.

**Download**: [Gradle Installation Guide](https://gradle.org/install/) (if you need a global install or for troubleshooting)

**Verification**: (Check `gradlew` wrapper version)

```Bash
./gradlew --version
```
### Git

Description: Essential for cloning the repository and managing source code.

**Download**: [Git Downloads](https://git-scm.com/downloads)

**Verification**:

```Bash
git --version
```
### Docker and Docker Compose

**Description**: Used to run the MongoDB database in a container, simplifying setup and ensuring consistency.

**Download**: [Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes Docker Engine and Docker Compose)

**Verification**:
```Bash
docker --version
docker compose version
```

#### Bash Shell (for parse-coverage.sh)

**Description**: The checkTestCoverage Gradle task executes a shell script (scripts/parse-coverage.sh) using bash.

**Availability**: Standard on most Linux/macOS systems. For Windows, use Git Bash or Windows Subsystem for Linux (WSL).

**Verification**:

```Bash
bash --version
```
(all already installed in the devcontainer)

## How to Run the Application

Follow these steps to get the application up and running:

### Cloning the Repository
```bash
git clone https://github.com/hibs28/MLA-app.git
```

As this is a monorepo you will need to go with the backend folder for authservice.

```bash
cd MLA-app/backend/authservice    # Navigate into the cloned directory
```

### GitHub Codespaces

#### Starting a new Devcontainer

1. Click on "Code"
2. Switch to the "Codespaces" tab
3. Create new Codespace from main
4. Open Codespace in VS code for best experience:

TODO: ADD RECORDING

Walktrough:

https://docs.github.com/en/codespaces/developing-in-a-codespace/using-github-codespaces-in-visual-studio-code

#### Spinning up auth service
```sh
docker-compose up authservice
```

#### Shutting down auth service
```sh
docker-compose down authservice
```

## Development without using Docker-Compose

### Build the Application

Use the Gradle Wrapper to build the project. This will download all necessary dependencies and compile the code:

```Bash
./gradlew build
```
This command also runs tests and generates Jacoco test coverage reports.

### Run the Application
Once the build is successful, you can run the Spring Boot application using the Gradle Wrapper:

```Bash
./gradlew bootRun
````
Alternatively, you can run the JAR file created in the build/libs directory:

```Bash
java -jar build/libs/auth-0.0.1-SNAPSHOT.jar # Adjust the JAR name if your version differs
```

#### Spin up MongoDB without docker-compose:
```Bash
docker run --name mongodb -d -p 27017:27017 -v mongodbdata:/data/db mongo:latest
```

### Connect to MongoDB

```Bash
mongosh -u root -p cfgmla23 --authenticationDatabase admin --host localhost --port 27017
```

Show registered users:
```
db.users.find()
```

### Check Test Coverage
Currently, the required threshold for test coverage is **70%**.
To check for authservice:

```bash
./gradlew checkInstructionCoverage
```

**Example Output:**

```
🔍 Instruction Coverage: 65.43%
⚠️ Coverage below threshold! Current coverage: 65.43%. Minimum required: 70%.
```

If the coverage is sufficient, you will see something like:

```
🔍 Instruction Coverage: 75.00%
```

