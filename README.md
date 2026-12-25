# MERN To-Do Application

A full-stack To-Do Application built using MongoDB, Express.js, React.js and Node.js.

## Features

- User Registration
- User Login
- JWT Authentication
- Protected Dashboard
- Add New Tasks
- View Tasks
- Update Tasks
- Delete Tasks
- User-specific Tasks
- Logout Functionality

## Technologies Used

**Frontend**
- React.js
- Vite
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

## Project Structure

- frontend/ - React frontend
- middleware/ - Authentication middleware
- models/ - MongoDB models
- routes/ - Authentication routes
- server.js - Backend server

## Installation

1. Clone the repository:

```bash
git clone https://github.com/gayu554/todo-rest-api.git
```

2. Open the project folder:

```bash
cd todo-rest-api
```

3. Install backend dependencies:

```bash
npm install
```

4. Create a `.env` file in the root folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the backend:

```bash
node server.js
```

6. Open another terminal and install frontend dependencies:

```bash
cd frontend
npm install
npm run dev
```

## Application URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## GitHub Repository

https://github.com/gayu554/todo-rest-api

## Author

GitHub: https://github.com/gayu554
