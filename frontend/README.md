# Frontend REST API Authentication Project

This project is a simple REST API authentication application built with a Node.js backend and a React frontend. It provides basic authentication functionality, allowing users to log in and access protected routes.

## Frontend Overview

The frontend is built using React and TypeScript. It includes components for user authentication and a protected dashboard that users can access after logging in.

### Project Structure

- `src/`
  - `index.tsx`: Entry point for the React application.
  - `App.tsx`: Main application component that sets up routing.
  - `components/`
    - `LoginForm.tsx`: Component for user login.
    - `ProtectedRoute.tsx`: Component for protecting routes based on authentication status.
  - `pages/`
    - `LoginPage.tsx`: Page that displays the login form.
    - `Dashboard.tsx`: Page displayed after successful login.
  - `services/`
    - `api.ts`: Functions for making API calls to the backend.
  - `hooks/`
    - `useAuth.ts`: Custom hook for managing authentication state.
  - `types/`
    - `index.ts`: TypeScript types and interfaces used in the frontend.

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd rest-auth-app/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and configure your environment variables.

### Running the Application

To start the frontend application, run:
```
npm start
```

This will start the development server and open the application in your default web browser.

### API Integration

The frontend communicates with the backend API for authentication. Ensure that the backend server is running and accessible.

### Contributing

Feel free to submit issues or pull requests if you have suggestions or improvements for the project.

### License

This project is licensed under the MIT License. See the LICENSE file for details.