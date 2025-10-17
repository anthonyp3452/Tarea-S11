import express from 'express';
import { json } from 'body-parser';
import { setAuthRoutes } from './routes/auth.routes';
import { errorMiddleware } from './middleware/error.middleware';
import { logger } from './utils/logger';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(json());
app.use(logger);

setAuthRoutes(app);
app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});