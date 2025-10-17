import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import { login } from '../services/api';
import useAuth from '../hooks/useAuth';

const LoginPage: React.FC = () => {
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const { setAuth } = useAuth();
    const history = useHistory();

    const handleLogin = async (email: string, password: string) => {
        try {
            setError(null);
            setSuccess(null);
            
            const response = await login(email, password);
            setAuth(response);
            setSuccess('Login successful! Redirecting...');
            
            // Redirect after a short delay
            setTimeout(() => {
                history.push('/dashboard');
            }, 1000);
        } catch (err: any) {
            setError(err.message || 'Invalid email or password');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Login</h2>
                {success && <div style={styles.success}>{success}</div>}
                {error && <div style={styles.error}>{error}</div>}
                <LoginForm onSubmit={handleLogin} />
                <div style={styles.credentials}>
                    <h4>Test Credentials:</h4>
                    <p><strong>Email:</strong> test@example.com | <strong>Password:</strong> password123</p>
                    <p><strong>Email:</strong> admin@example.com | <strong>Password:</strong> admin123</p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        padding: '20px',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        padding: '30px',
        maxWidth: '500px',
        width: '100%',
    },
    title: {
        textAlign: 'center' as const,
        marginBottom: '30px',
        color: '#333',
        fontSize: '28px',
    },
    success: {
        backgroundColor: '#d4edda',
        color: '#155724',
        padding: '10px',
        borderRadius: '4px',
        marginBottom: '15px',
        border: '1px solid #c3e6cb',
    },
    error: {
        backgroundColor: '#f8d7da',
        color: '#721c24',
        padding: '10px',
        borderRadius: '4px',
        marginBottom: '15px',
        border: '1px solid #f5c6cb',
    },
    credentials: {
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '4px',
        border: '1px solid #dee2e6',
    },
};

export default LoginPage;