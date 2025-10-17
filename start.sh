#!/bin/bash

echo "Starting REST Authentication App..."
echo

echo "Starting Backend..."
cd backend && npm run dev &
BACKEND_PID=$!

sleep 3

echo "Starting Frontend..."
cd ../frontend && npm start &
FRONTEND_PID=$!

echo
echo "Both servers are starting..."
echo "Backend will be available at: http://localhost:5000"
echo "Frontend will be available at: http://localhost:3000"
echo
echo "Test credentials:"
echo "Email: test@example.com | Password: password123"
echo "Email: admin@example.com | Password: admin123"
echo
echo "Press Ctrl+C to stop both servers"

# Function to cleanup background processes
cleanup() {
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for user input
wait
