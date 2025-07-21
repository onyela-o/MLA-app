## 📡 Fitbit API Endpoints

---

## /exercises

---

All Fitbit endpoints are under `/exercises/fitbit` and require `Authorization: Bearer <token>` header unless otherwise noted.

---

### ✅ Fitbit Health Check

- **GET** `/exercises/fitbit/test`  
  Returns a simple confirmation that the Fitbit API integration is working.

  ```json
  "Fitbit API is connected 🎉"
  ```

---

### 🔐 Connect to Fitbit (OAuth)

- **GET** `/exercises/fitbit/connect`  
  Redirects user to Fitbit login page to authorize the app.

---

### 🔄 Exchange Authorization Code for Token

- **POST** `/exercises/fitbit/token`

  Request body:

  ```json
  {
    "code": "AUTHORIZATION_CODE_FROM_FITBIT",
    "state": "STATE_STRING"
  }
  ```

  Returns access and refresh tokens on success.

---

### 💤 Get Sleep Data (Last 7 Days)

- **GET** `/exercises/fitbit/sleep?user_id=YOUR_USER_ID`  
  Requires `Authorization` header.  
  Returns an array of sleep records with date and duration.

---

### 🎯 Get Daily Activity Goals

- **GET** `/exercises/fitbit/goals?user_id=YOUR_USER_ID`  
  Requires `Authorization` header.  
  Returns user's daily Fitbit activity goals.

---

### 📈 Get Weekly Activity Summary

- **GET** `/exercises/fitbit/activity?user_id=YOUR_USER_ID`  
  Requires `Authorization` header.  
  Returns:
  - Weekly summary: steps, floors, active minutes
  - Daily summary of the same data
