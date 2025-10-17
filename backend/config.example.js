// Backend Configuration Example
// Copy this file to config.js and update the values

module.exports = {
    port: process.env.PORT || 5000,
    jwtSecret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
    
    // Database Configuration (for future use)
    database: {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 27017,
        name: process.env.DB_NAME || 'rest_auth_app'
    }
};
