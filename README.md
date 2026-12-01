# Library Management API

A RESTful Library Management API built using **Node.js, Express.js, MongoDB and Mongoose**.

## Features

- Add and retrieve books
- Register and retrieve members
- Borrow books
- Return borrowed books
- Track available book copies
- Maintain borrowing records
- MongoDB database integration using Mongoose

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript

## Project Structure

```text
library_management/
├── database/
│   └── dbConfig.js
├── controllers/
│   ├── bookController.js
│   ├── memberController.js
│   └── borrowController.js
├── models/
│   ├── Book.js
│   ├── Member.js
│   └── BorrowRecord.js
├── routes/
│   ├── bookRoutes.js
│   ├── memberRoutes.js
│   └── borrowRoutes.js
├── .env
├── .gitignore
├── index.js
└── package.json
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd library_management
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

5. Start the development server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Add a book |
| GET | `/api/books` | Retrieve all books |
| POST | `/api/members` | Register a member |
| GET | `/api/members` | Retrieve all members |
| POST | `/api/borrow/:bookId` | Borrow a book |
| PUT | `/api/borrow/:borrowId/return` | Return a book |
| GET | `/api/borrow` | Retrieve borrowing records |

## Database

MongoDB Atlas is used for persistent data storage.

The application uses three collections:

- `books`
- `members`
- `borrowrecords`

Mongoose schemas define the document structure and relationships between books, members and borrowing records.

## API Testing

All API endpoints were tested using **Postman**.

## License

This project is developed for learning and educational purposes.
