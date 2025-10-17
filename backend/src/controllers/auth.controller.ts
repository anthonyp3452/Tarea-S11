import { AuthService } from '../services/auth.service';
import jwt from 'jsonwebtoken';

export class AuthController {
    private authService: AuthService;

    constructor() {
        this.authService = new AuthService();
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;

            // Validate credentials
            if (!email || !password) {
                return res.status(400).json({ message: 'Email and password are required' });
            }

            // Validate user credentials
            const user = this.authService.validateUser(email, password);

            if (!user) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            // Generate JWT token
            const token = jwt.sign(
                { userId: user.id, email: user.email },
                process.env.JWT_SECRET || 'your-secret-key',
                { expiresIn: '1h' }
            );

            // Return success response with token
            return res.status(200).json({ 
                message: 'Login successful', 
                token,
                user: { id: user.id, email: user.email }
            });
        } catch (error) {
            console.error('Login error:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
    }
}