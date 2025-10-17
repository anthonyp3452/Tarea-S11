# Backend REST API for Authentication

This project is a REST API built with Node.js and Express that provides basic authentication functionality. It connects to a frontend application for user login and session management.

## Project Structure

- **src/**: Contains the source code for the backend application.
  - **app.ts**: Initializes the Express application, sets up middleware, and connects routes.
  - **server.ts**: Starts the server and listens on a specified port.
  - **controllers/**: Contains controllers for handling requests.
    - **auth.controller.ts**: Handles authentication-related requests.
  - **routes/**: Defines the API routes.
    - **auth.routes.ts**: Sets up authentication routes.
  - **middleware/**: Contains middleware functions.
    - **auth.middleware.ts**: Middleware for authentication checks.
    - **error.middleware.ts**: Middleware for error handling.
  - **models/**: Contains data models.
    - **user.model.ts**: Represents user data.
  - **services/**: Contains business logic.
    - **auth.service.ts**: Validates user credentials.
  - **utils/**: Contains utility functions.
    - **logger.ts**: Logger utility for logging messages.
  - **types/**: Contains TypeScript types and interfaces.
    - **index.d.ts**: Type definitions used throughout the backend.

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd rest-auth-app/backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Copy `.env.example` to `.env` and set the required variables.

4. **Run the application**:
   ```bash
   npm start
   ```

## API Endpoints

- **POST /login**: Authenticates a user and returns a token if successful.

## Logging

The application uses a logger utility for logging messages, which can be found in `src/utils/logger.ts`.

## Error Handling

Error handling middleware is implemented to catch and respond to errors gracefully.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.