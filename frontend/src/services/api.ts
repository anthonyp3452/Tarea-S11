import axios from 'axios';

const apiClient = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const login = async (email: string, password: string) => {
    try {
        const response = await apiClient.post('/login', { email, password });
        
        // Save token to localStorage
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        
        return response.data;
    } catch (error) {
        // Clear token on error
        localStorage.removeItem('token');
        throw error.response?.data || error.message;
    }
};

export const logout = () => {
    localStorage.removeItem('token');
};