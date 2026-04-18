# Express Sequelize Backend Project

## 📌 Project Description
This is a simple backend application built using **Node.js, Express, and Sequelize**.
It demonstrates database modeling, relationships, and full CRUD operations.

---

## ⚙️ Technologies Used              //BaraShurab-12429432
- Node.js                           //  (❁´◡`❁)
- Express.js
- Sequelize ORM
- SQLite (Database)
- Sequelize CLI

---

## 📁 Models

### User
- id
- name
- email
- createdAt
- updatedAt

### Post
- id
- title
- content
- userId
- createdAt
- updatedAt

---

## 🔗 Relationships

- One User can have many Posts
- One Post belongs to one User

---

## 🚀 How to Run the Project

### 1. Install dependencies
```bash
npm install
2. Run migrations
npx sequelize-cli db:migrate
3. Start server
npm run dev
🌐 Base URL
http://localhost:3000
📌 API Endpoints
Users
GET /users → Get all users (with posts)
GET /users/:id → Get one user (with posts)
POST /users → Create user
PUT /users/:id → Update user
DELETE /users/:id → Delete user
Posts
GET /posts → Get all posts
GET /posts/:id → Get one post
POST /posts → Create post
PUT /posts/:id → Update post
DELETE /posts/:id → Delete post
🧪 Sample Requests
Create User
{
  "name": "Ali",
  "email": "ali@test.com"
}
Create Post
{
  "title": "My First Post",
  "content": "Hello World",
  "userId": 1
}
📌 Notes
Make sure the server is running before testing APIs.
Use Postman to test POST/PUT/DELETE requests.
Users are linked to Posts using userId.
👨‍💻 Author

Student Backend Project - Express & Sequelize