# MERN To-Do Application

A full-stack To-Do Application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). Users can register, log in, and manage their personal tasks securely.

## Live Demo

- **Frontend:** https://todo-rest-api-1-tzpo.onrender.com
- **Backend:** https://todo-rest-api-0g9s.onrender.com
- **GitHub Repository:** https://github.com/gayu554/todo-rest-api

## Features

- User Registration and Login
- Secure Password Hashing using bcrypt
- JWT Authentication
- Add New Tasks
- View All Tasks
- Update Tasks
- Delete Tasks
- Mark Tasks as Completed
- Filter Tasks (All, Completed, Pending)
- User-specific Task Management
- Responsive Dashboard

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS

## Project Structure

```text
todo-rest-api/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
│
├── middleware/
│   └── auth.js
│
├── models/
│   ├── Todo.js
│   └── User.js
│
├── routes/
│   └── auth.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/gayu554/todo-rest-api.git
cd todo-rest-api
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root folder.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key
```

### 4. Start Backend Server

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

### 6. Start Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/todos` | Get user tasks |
| POST | `/api/todos` | Create task |
| PUT | `/api/todos/:id` | Update task |
| DELETE | `/api/todos/:id` | Delete task |

## Deployment

- Frontend deployed using Render Static Site.
- Backend deployed using Render Web Service.
- Database hosted on MongoDB Atlas.

## Author

**Gayatri**

GitHub: https://github.com/gayu554

## Conclusion

This project demonstrates full-stack web development using the MERN stack. It provides secure user authentication and task management functionality with a React frontend, Node.js backend, and MongoDB database.
