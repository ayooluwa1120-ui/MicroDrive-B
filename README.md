# MicroDrive-B

MicroDrive-B is a small Express and TypeScript REST API with Neon PostgreSQL persistence. It currently provides a user signup endpoint that validates input, hashes passwords with bcrypt, and stores user records in PostgreSQL.

## Stack

- Node.js 24+
- Express 5
- TypeScript 7
- Zod 4 for request validation
- bcryptjs for password hashing
- Neon serverless PostgreSQL
- CORS
- dotenv

## Project structure

```text
server.ts                 Express application entry point
routes/users.route.ts     User route registration
controllers/users.controller.ts  Validation and signup handling
models/users.model.ts     Neon database query
schemas/users.schema.ts   Zod signup validation schema
aliases/interfaces.ts     Shared User type
```

## Prerequisites

- Node.js 24 or newer
- npm
- A Neon PostgreSQL database
- A `users` table that supports the signup query


## Install and run

```powershell
npm install
npm run dev
```

The server listens on `http://localhost:4000`.

## Endpoints

### Root

```http
GET /
```

Response: plain-text welcome message.

### Signup

```http
POST /api/user/signup
Content-Type: application/json
```

Request body:

```json
{
  "firstName": "Joseph",
  "lastName": "Example",
  "email": "joseph@example.com",
  "password": "secure-password"
}
```

Validation rules:

- `firstName`: string, trimmed, at least 3 characters
- `lastName`: string, trimmed, at least 3 characters
- `email`: valid email address
- `password`: string, trimmed, at least 8 characters

Successful response: `201 Created`

```json
{
  "id": 1,
  "firstname": "Joseph",
  "lastname": "Example",
  "email": "joseph@example.com"
}
```

The response excludes the password hash.

Invalid request: `400 Bad Request`

```json
{
  "errors": {
    "firstName": ["Too small: expected string to have >=3 characters"],
    "email": ["Invalid email address"]
  }
}
```

Duplicate email: `409 Conflict`

```json
{
  "errors": {
    "email": ["Email already exist!"]
  }
}
```

## Request flow

1. Express enables CORS and parses JSON bodies.
2. `/api/user/signup` routes to `createUser`.
3. Zod validates and trims the signup payload.
4. bcrypt hashes the password with 10 salt rounds.
5. The Neon model inserts the user and returns a password-free record.

## Review notes

- No authentication or authorization endpoints are implemented yet.
- There are no test suites and the `npm test` script is intentionally a placeholder.
- There is no database migration or schema initialization script.
- CORS is currently open to all origins.
- Unexpected database errors are rethrown rather than returned as formatted API responses.
- The signup endpoint does not normalize or lower-case email addresses before storage.
- Environment validation is minimal; `DATABASE_URL` must be configured for database operations.

## Commands

```powershell
npm run dev       # Start the server
npx tsc --noEmit  # Type-check the project
```