# User REST API

CRUD API built with Node.js and Express. Data is kept in memory and resets on restart.

## Run
    npm install
    node server.js

## Endpoints
| Method | URL        | Action          |
|--------|------------|-----------------|
| POST   | /users     | Create a user   |
| GET    | /users     | List all users  |
| GET    | /users/:id | Get one user    |
| PUT    | /users/:id | Update a user   |
| DELETE | /users/:id | Delete a user   |

Example body: {"name": "Ada", "email": "ada@example.com", "age": 25}
