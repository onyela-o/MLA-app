## 📡 API Endpoints

---

## /exercises

---

### ✅ Health Check

- **GET** `/exercises/test`  
  Returns a confirmation message that the service is running.

  ```json
  {
    "message": "Exercise tracking API is working!"
  }
  ```

---

### 📋 Get All Exercises

- **GET** `/exercises`  
  Retrieves all exercise records.

---

### 🔍 Get Exercise by ID

- **GET** `/exercises/:id`  
  Retrieves one exercise by its unique ID.

  Example URL:

  ```
  http://localhost:3000/exercises/6866d14f9a29419727aaa633
  ```

---

### ➕ Add New Exercise

- **POST** `/exercises/add`  
  Creates a new exercise record.

  Request body example:

  ```json
  {
    "username": "jane.doe",
    "exerciseType": "Running",
    "description": "Morning jog",
    "duration": 30,
    "date": "2025-07-21"
  }
  ```

  Success response:

  ```json
  {
    "message": "Exercise added!"
  }
  ```

---

### ✏️ Update Exercise by ID

- **PUT** `/exercises/update/:id`  
  Updates an existing exercise by its ID.

  Request body example (all fields required):

  ```json
  {
    "username": "jane.doe",
    "exerciseType": "Yoga",
    "description": "Evening session",
    "duration": 45,
    "date": "2025-07-20"
  }
  ```

  Success response:

  ```json
  {
    "message": "Exercise updated!",
    "exercise": {
      /* updated exercise object */
    }
  }
  ```

---

### 🗑️ Delete Exercise by ID

- **DELETE** `/exercises/:id`  
  Deletes an exercise by its unique ID.

  Example URL:

  ```bash
  http://localhost:3000/exercises/6866d14f9a29419727aaa633
  ```

  Success response:

  ```json
  {
    "message": "Exercise deleted."
  }
  ```
