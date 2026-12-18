# Chat Application

A full-stack real-time chat application containing separate Angular 16 and NestJS projects.

## Repository structure

- `chat-application/` - Angular 16 web client
- `chat-backend/` - NestJS 10 API and WebSocket server using MongoDB

## Features

- User registration and login
- JWT authentication
- Real-time messaging
- Socket.IO event handling
- User profile and data holder services
- Angular page modules for home, login, registration, messages, and profile
- NestJS auth, message, and application modules

## Frontend

The frontend is an Angular application located in `chat-application/`.

```bash
cd chat-application
npm install
npm start
```

The development server normally starts on `http://localhost:4200`.

## Backend

The backend is a NestJS application located in `chat-backend/`.

```bash
cd chat-backend
npm install
npm run start:dev
```

The backend uses MongoDB through Mongoose, JWT authentication, and NestJS WebSockets.

## Requirements

- Node.js 18 or newer
- npm
- Angular CLI-compatible environment
- MongoDB
- A reachable backend API and WebSocket URL

## Running with separate terminals

```bash
# Terminal 1
cd chat-backend
npm install
npm run start:dev

# Terminal 2
cd chat-application
npm install
npm start
```

## Testing

```bash
# Angular
cd chat-application
npm test

# NestJS
cd chat-backend
npm test
npm run test:e2e
```

## Author

Built by [Rokan Raja](https://github.com/Rokan-Raja).
