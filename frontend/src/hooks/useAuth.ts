import { useState, useEffect } from 'react';

interface AuthContext {
    isAuthenticated: boolean;
    loading: boolean;
    setAuth: (userData: any) => void;
    logout: () => void;
}

const useAuth = (): AuthContext => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const setAuth = (userData: any) => {
        setIsAuthenticated(true);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
    };

    return { isAuthenticated, loading, setAuth, logout };
};

export default useAuth;