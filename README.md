# PR Review Test API

A sample Express.js backend for testing AI PR review tools.

## Setup

```bash
npm install
npm start
```

## API Endpoints

- `POST /api/login` - User login
- `POST /api/register` - User registration
- `GET /api/user/:id` - Get user by ID (requires auth)
- `GET /health` - Health check

## Mock Users

- john@example.com / password123
- jane@example.com / password123
- admin@example.com / admin123
