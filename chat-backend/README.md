# Chat Backend

A NestJS backend for real-time chat applications. It provides authentication, JWT-based guards, REST controllers, MongoDB persistence, and Socket.IO WebSocket support.

## Features

- NestJS modular application structure
- JWT authentication module
- Authentication guard and controller
- User and message API support
- MongoDB integration through Mongoose
- Socket.IO WebSocket support
- REST and WebSocket-ready TypeScript services

## Technology stack

- NestJS 10
- TypeScript
- Node.js
- MongoDB
- Mongoose
- JWT
- Socket.IO
- Joi

## Project structure

- `src/auth/` - authentication controller, service, guard, and module
- `src/message/` - message DTO, controller, service, and module
- `src/app.module.ts` - application module composition
- `src/main.ts` - server bootstrap

## Requirements

- Node.js 18 or newer
- npm
- MongoDB running locally or a MongoDB connection string

## Setup

1. Change into the backend directory:

   ```bash
   cd chat-backend
   npm install
   ```

2. Configure environment variables for MongoDB and JWT. Create a `.env` file when configuration is added to the project, for example:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/chat
   JWT_SECRET=replace-with-a-long-random-secret
   PORT=3000
   ```

3. Start MongoDB and run the server:

   ```bash
   npm run start:dev
   ```

## Scripts

```bash
npm run start:dev  # development mode with reload
npm run build      # compile TypeScript
npm run start:prod # run compiled output
npm test           # unit tests
npm run test:e2e   # end-to-end tests
npm run lint       # lint TypeScript sources
```

## Main repository

- [Chat application](https://github.com/Rokan-Raja/chat-application)

## Author

Built by [Rokan Raja](https://github.com/Rokan-Raja).
