import { Router } from 'express';
import AuthController from '../controllers/auth.controller';

const router = Router();
const authController = new AuthController();

export default function setAuthRoutes(app: Router) {
    app.post('/login', authController.login.bind(authController));
}