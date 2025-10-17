import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { setAuthRoutes } from './routes/auth.routes';
import { errorMiddleware } from './middleware/error.middleware';
import { logger } from './utils/logger';

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
setAuthRoutes(app);

// Error handling middleware
app.use(errorMiddleware);

// Logger
app.use((req, res, next) => {
    logger.info(`${req.method} ${req.url}`);
    next();
});

export default app;