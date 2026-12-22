# Library Management API

REST API built with Node.js, Express, MongoDB and Mongoose for managing books and student issue/return records.

## Setup

1. Open a terminal in the `library-api` folder.
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env` and set your MongoDB connection string.

```bash
npm run dev
```

The server runs at `http://localhost:5000` by default. Do not commit your real `.env` file.

## Book endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/books` | Add a book |
| GET | `/api/books` | List all books |
| GET | `/api/books/:id` | Get one book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

Example body for adding a book:

```json
{ "title": "The Alchemist", "author": "Paulo Coelho", "copies": 4 }
```

## Issue and return endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/issues` | Issue a book |
| GET | `/api/issues` | List issue records with book details |
| PUT | `/api/issues/:id/return` | Return an issued book |

Example issue body:

```json
{ "studentName": "Aarav", "bookId": "YOUR_BOOK_OBJECT_ID" }
```

## Business rules

- A book must exist and have at least one copy before it can be issued.
- Issuing decrements the available copy count.
- Returning increments the copy count and changes the issue status to `Returned`.
- An issue record cannot be returned twice.
- A book with an active issue cannot be deleted.

Use Postman to test all endpoints. Successful creation responds with HTTP 201; successful reads, updates and deletes respond with HTTP 200. Invalid input uses HTTP 400, missing records use HTTP 404, and unexpected server errors use HTTP 500.
