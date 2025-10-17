import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { logout } from '../services/api';

const Dashboard: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const { isAuthenticated, logout: authLogout } = useAuth();
    const history = useHistory();

    useEffect(() => {
        if (!isAuthenticated) {
            history.push('/login');
            return;
        }

        // Get user info from token (in a real app, you'd decode the JWT)
        const token = localStorage.getItem('token');
        if (token) {
            try {
                // Simple token decode (in production, use a proper JWT library)
                const payload = JSON.parse(atob(token.split('.')[1]));
                setUser(payload);
            } catch (error) {
                console.error('Error decoding token:', error);
                handleLogout();
            }
        }
    }, [isAuthenticated, history]);

    const handleLogout = () => {
        logout();
        authLogout();
        history.push('/login');
    };

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Dashboard</h1>
                <button onClick={handleLogout} style={styles.logoutButton}>
                    Logout
                </button>
            </div>
            
            <div style={styles.content}>
                <div style={styles.card}>
                    <h2>Welcome to your Dashboard!</h2>
                    <p>You have successfully logged in.</p>
                    
                    {user && (
                        <div style={styles.userInfo}>
                            <h3>User Information:</h3>
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>User ID:</strong> {user.userId}</p>
                            <p><strong>Login Time:</strong> {new Date(user.iat * 1000).toLocaleString()}</p>
                            <p><strong>Token Expires:</strong> {new Date(user.exp * 1000).toLocaleString()}</p>
                        </div>
                    )}
                </div>
                
                <div style={styles.card}>
                    <h3>Features Available:</h3>
                    <ul>
                        <li>✅ Authentication with JWT tokens</li>
                        <li>✅ Protected routes</li>
                        <li>✅ Token storage in localStorage</li>
                        <li>✅ Automatic logout on token expiry</li>
                        <li>✅ Responsive UI design</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: '20px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    title: {
        margin: 0,
        color: '#333',
    },
    logoutButton: {
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px',
    },
    content: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
    },
    card: {
        backgroundColor: 'white',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    userInfo: {
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '5px',
        border: '1px solid #dee2e6',
    },
};

export default Dashboard;