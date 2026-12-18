# Chat Frontend

An Angular 16 single-page chat client that connects to the companion NestJS chat backend.

## Features

- Login and registration pages
- Home dashboard
- Real-time message interface
- User profile page
- Header and shared application components
- Socket.IO integration
- API and application state services
- Pipes and reusable form controls

## Technology stack

- Angular 16
- TypeScript
- RxJS
- ngx-socket-io
- ng-select2-component
- Jasmine and Karma

## Project structure

- `src/app/pages/` - login, register, home, message, and profile pages
- `src/app/components/` - shared application components
- `src/app/services/` - API, events, socket, state, and form services
- `src/app/pipes/` - display formatting pipes
- `src/app/app-routing.module.ts` - application routes

## Requirements

- Node.js 18 or newer
- npm
- Angular CLI
- The companion chat backend

## Setup

1. Open the frontend directory:

   ```bash
   cd chat-application
   npm install
   ```

2. Configure the backend API and Socket.IO URLs in the existing service files if they differ from their local defaults.

3. Start the development server:

   ```bash
   npm start
   ```

4. Open `http://localhost:4200`.

## Scripts

```bash
npm start
npm run build
npm test
npm run watch
```

## Backend

Start the companion backend from the sibling `chat-backend/` directory.

## Main repository

- [Chat application](https://github.com/Rokan-Raja/chat-application)

## Author

Built by [Rokan Raja](https://github.com/Rokan-Raja).
