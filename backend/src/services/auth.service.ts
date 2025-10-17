import { User } from '../models/user.model';

export class AuthService {
    private users: User[] = [];

    constructor() {
        // In a real application, you would fetch users from a database
        this.users.push({ 
            id: '1', 
            email: 'test@example.com', 
            password: 'password123' 
        });
        this.users.push({ 
            id: '2', 
            email: 'admin@example.com', 
            password: 'admin123' 
        });
    }

    public validateUser(email: string, password: string): User | null {
        const user = this.users.find(user => user.email === email && user.password === password);
        return user || null;
    }
}