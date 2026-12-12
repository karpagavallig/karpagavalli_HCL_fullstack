# 🚀 TaskFlow Pro – Smart Task Management API

**TaskFlow Pro** is a professional RESTful Task Management API developed using Node.js, Express.js, and MongoDB. It helps manage tasks efficiently through CRUD operations, filtering, searching, sorting, pagination, and task statistics.

## ✨ Features

- Create new tasks.
- Retrieve all tasks and individual tasks.
- Update existing tasks.
- Delete tasks.
- Manage task status and priority.
- Organize tasks using categories.
- Search tasks by title.
- Filter tasks by status, priority, and category.
- Sort tasks.
- Pagination support.
- View task statistics.
- Track overdue and upcoming tasks.
- Centralized error handling and validation.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JavaScript | Backend programming |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |
| Nodemon | Development server |
| Postman | API testing |

## 📁 Project Structure

```text
TaskFlowPro/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── utils/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd TaskFlowPro
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflowpro
NODE_ENV=development
```

For MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string.

### 5. Start the development server

```bash
npm run dev
```

The API will run at:

`http://localhost:5000`

## 🔗 API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Retrieve task statistics |
| GET | `/api/tasks/overdue` | Retrieve overdue tasks |
| GET | `/api/tasks/upcoming` | Retrieve upcoming tasks |

## 📝 Sample API Request

**POST** `/api/tasks`

```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "category": "Study",
  "dueDate": "2026-12-15"
}
```

## 🔍 Filtering and Searching

The API supports query parameters:

| Parameter | Description |
|---|---|
| `status` | Filter by Pending, In Progress, or Completed |
| `priority` | Filter by Low, Medium, or High |
| `category` | Filter by task category |
| `search` | Search task titles |
| `sort` | Sort task records |
| `page` | Select page number |
| `limit` | Set the number of records per page |

Examples:

```text
/api/tasks?status=Pending
/api/tasks?priority=High
/api/tasks?search=assignment
/api/tasks?page=1&limit=10
```

## 🧪 API Testing

The API was tested using Postman.

The following operations were tested successfully:

- POST – Create task
- GET – Retrieve all tasks
- GET by ID – Retrieve an individual task
- PATCH – Update task
- DELETE – Delete task
- GET – Task statistics
- GET – Status and priority filtering
- GET – Overdue tasks
- GET – Upcoming tasks

## 🗄️ Database

MongoDB is used to store task information.

Mongoose provides schema validation and automatic timestamps (`createdAt` and `updatedAt`).

## 🔐 Error Handling

- Required field validation.
- Enum validation for status, priority, and category.
- Invalid MongoDB ID handling.
- Centralized error middleware.
- HTTP status codes and JSON error responses.

## 🤖 AI Usage Disclosure

AI tools were used for learning assistance, code guidance, debugging support, and documentation. The project was developed and tested as part of the full-stack training milestone.

## 👩‍💻 Developer

**Karpagavalli G.**  
B.E. Computer Science and Engineering (AI & ML)

**Project:** TaskFlow Pro – Smart Task Management API

## 📌 Project Status

Core backend development and API testing completed.