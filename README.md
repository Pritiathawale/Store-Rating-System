# Store Rating Application

## Overview

This is a full-stack web application developed as part of the Full Stack Intern Challenge.

The application allows users to browse stores and submit ratings from 1 to 5. Based on the user's role, different features are available after login.

### User Roles

* System Administrator
* Normal User
* Store Owner

---

## Tech Stack

### Frontend

* React.js
* React Router
* Axios
* Bootstrap

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

### Database

* PostgreSQL

### ORM

* Sequelize

---

## Features

### System Administrator

* Login to the system
* View dashboard statistics

  * Total Users
  * Total Stores
  * Total Ratings
* Add new users
* Add new stores
* View all users
* View all stores
* Search and filter users
* Search and filter stores
* View user details

### Normal User

* Register and login
* Browse all stores
* Search stores by name and address
* Submit ratings
* Update ratings
* Change password

### Store Owner

* Login to the system
* View users who rated their store
* View average store rating
* Change password

---

## Database Design

The application uses PostgreSQL with Sequelize ORM.

### Tables

#### Users

* id
* name
* email
* password
* address
* role

#### Stores

* id
* name
* email
* address
* ownerId

#### Ratings

* id
* userId
* storeId
* rating

---

## Validation Rules

### Name

* Minimum 20 characters
* Maximum 60 characters

### Address

* Maximum 400 characters

### Password

* 8 to 16 characters
* At least one uppercase letter
* At least one special character

### Email

* Valid email format

---

## Project Structure

store-rating-app/

backend/

* config/
* controllers/
* middleware/
* models/
* routes/
* utils/
* seed.js
* server.js

frontend/

* src/

  * api/
  * components/
  * context/
  * pages/

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd store-rating-app
```

### 2. Create PostgreSQL Database

```sql
CREATE DATABASE store_rating_db;
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000

DB_NAME=store_rating_system
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost

JWT_SECRET=your_secret_key
```

Run the backend:

```bash
npm run dev
```

### 4. Create Admin User

```bash
npm run seed
```

Default Admin Credentials:

Email:
[admin@example.com](mailto:admin@example.com)

Password:
Admin@1234

### 5. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

## API Testing

The APIs were tested using Postman.

Main APIs:

* User Registration
* User Login
* Password Update
* Admin Dashboard
* User Management
* Store Management
* Rating Submission
* Store Owner Dashboard

---

## Future Improvements

* Better UI design
* Pagination for large datasets
* Email verification
* Password reset functionality
* Automated testing
* Store owner selection dropdown while creating stores

---

## Security Features

* Password hashing using bcryptjs
* JWT-based authentication
* Role-based access control
* Protected routes
* Input validation

---

