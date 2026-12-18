# User REST API (Saiket Task 4)

A basic REST API built with Node.js and Express that performs CRUD operations on a **User** entity (name, email, age). Data is stored in memory, so it resets when the server restarts.

## Tech Stack
- Node.js
- Express
- JSON for requests and responses

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/ZachOG10/saiket-task-4-API.git
   cd saiket-task-4-API
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. The API runs at `http://localhost:3000`.

## Endpoints

| Method | URL          | Description      | Success Status |
|--------|--------------|------------------|----------------|
| GET    | `/`          | API status       | 200            |
| POST   | `/users`     | Create a user    | 201            |
| GET    | `/users`     | Get all users    | 200            |
| GET    | `/users/:id` | Get one user     | 200            |
| PUT    | `/users/:id` | Update a user    | 200            |
| DELETE | `/users/:id` | Delete a user    | 200            |

## User Format

```json
{
  "name": "Ada",
  "email": "ada@example.com",
  "age": 25
}
```

## Validation Rules
- `name` is required and must not be empty
- `email` is required and must contain `@`
- `age` must be a positive whole number

Invalid data returns **400**. A user that doesn't exist returns **404**.

## Testing

I tested every endpoint using the REST Client extension in VS Code, because Postman would not install on my computer. The requests are saved in `requests.http`.

| Test                    | Expected | Result |
|-------------------------|----------|--------|
| Create a user           | 201      | Passed |
| Get all users           | 200      | Passed |
| Get one user            | 200      | Passed |
| Update a user           | 200      | Passed |
| Invalid data            | 400      | Passed |
| Delete a user           | 200      | Passed |
| Get a deleted user      | 404      | Passed |

Screenshots of each response are in the `screenshots` folder.

## Author
Aondowase Zachariah Ushahemba