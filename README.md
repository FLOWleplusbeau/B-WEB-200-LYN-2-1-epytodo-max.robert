<div align="center">

# EPyTodo
### Epitech — Web Development | Year 1

![Language](https://img.shields.io/badge/language-JavaScript-blue?style=for-the-badge)
![Year](https://img.shields.io/badge/year-2024-lightgrey?style=for-the-badge)
![Grade](https://img.shields.io/badge/grade-6%2F57_tests-red?style=for-the-badge)

</div>

REST API for a todo list application, built with Node.js, Express, and MySQL. Users register, log in, and manage their own tasks — each todo has a title, description, due date, and a status (`not started`, `todo`, `in progress`, `done`).

## How it works

```
src/
  index.js              Express app setup, route mounting, server start
  config/               MySQL connection pool (mysql2)
  middleware/
    auth.js             JWT verification middleware
    notFound.js         catch-all 404 handler
  routes/
    auth/auth.js        POST /register, POST /login
    user/               GET /user, PUT /user, DELETE /user (own profile)
    users/              GET /users, GET /users/:id (admin-style access)
    todos/todos.js      CRUD on /todos
epytodo.sql             database schema (user + todo tables)
```

Registration hashes the password with bcryptjs and returns a JWT. Login verifies the hash and returns a new token. Every protected route passes through the JWT middleware, which decodes the token and attaches the user to the request.

The database schema uses a MySQL `ENUM` for todo status and a foreign key from `todo.user_id` to `user.id`.

## Build & Run

```bash
# Requires Node.js and a running MySQL instance
npm install
# Create a .env with DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, SECRET_KEY, PORT
node src/index.js
# or
npm start
```

Initialize the database:
```bash
mysql -u root -p < epytodo.sql
```

## A few things worth noting

JWT tokens are signed with `process.env.SECRET_KEY` from `.env`. The `/register` endpoint signs on `email`, while `/login` signs on `user.id` — a slight inconsistency that means the middleware has to handle both claim shapes.

The route structure mirrors the resource hierarchy directly: `/user` for the authenticated user's own data, `/users` for listing all users, `/todos` for task CRUD. Each folder is its own Express Router mounted in `index.js`.

---

Built as part of my Epitech curriculum (Promo 2028).  
Group project with [max.robert](https://github.com/maxrobert).  
Check the rest of my projects at [github.com/FLOWleplusbeau](https://github.com/FLOWleplusbeau).
