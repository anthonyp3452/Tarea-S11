export interface User {
    id: string;
    email: string;
    password: string;
}

export class UserModel {
    private users: User[] = [];

    public createUser(email: string, password: string): User {
        const newUser: User = {
            id: this.generateId(),
            email,
            password,
        };
        this.users.push(newUser);
        return newUser;
    }

    public findUserByEmail(email: string): User | undefined {
        return this.users.find(user => user.email === email);
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}