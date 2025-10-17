import { Request, Response, NextFunction } from 'express';

export const basicAuth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.sendStatus(401);
    }

    const token = authHeader.split(' ')[1];
    const [email, password] = Buffer.from(token, 'base64').toString().split(':');

    // Here you would typically validate the email and password against your user database
    if (email === 'user@example.com' && password === 'password') {
        next();
    } else {
        res.sendStatus(403);
    }
};