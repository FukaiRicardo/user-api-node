# User API

RESTful API for user management built with Node.js, Express, MongoDB Atlas and JWT authentication.

## Features
- User registration
- User login with JWT authentication
- Protected routes with middleware
- MongoDB Atlas integration
- REST API architecture

## Tech Stack
- Node.js
- Express
- MongoDB + Mongoose
- JSON Web Token (JWT)

## Installation

```bash
git clone https://github.com/FukaiRicardo/user-api-node.git
cd user-api-node
npm install
```

## Environment Variables

Create a .env file:

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret
PORT=3000
```

## Run

```bash
npm run dev
```

## API Endpoints

### Auth
```http
POST /api/auth/register
POST /api/auth/login
```

### Users
```http
GET /api/users
```

## Example Protected Route
Requires Bearer Token in Authorization header.

```http
Authorization: Bearer your_token_here
```

## Author
Fukai Ricardo