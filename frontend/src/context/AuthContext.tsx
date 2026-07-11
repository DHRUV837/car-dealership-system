import { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import api from '../services/api';

interface AuthContextType {
    isAuthenticated: boolean;
    isAdmin: boolean;
    login: (token: string) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [isAdmin, setIsAdmin] = useState<boolean>(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                // very simple manual JWT decode for role (production apps should verify properly or fetch user /me)
                const payload = JSON.parse(atob(token.split('.')[1]));
                setIsAuthenticated(true);
                // "roles" claim depends on how Spring Security sets it. Usually "ROLE_ADMIN" or "ADMIN"
                if (payload.sub) {
                   // if we don't have roles in token, we need a /me endpoint. Assuming roles isn't exposed properly, we'd need to adjust backend.
                   // Let's assume roles is in payload as "roles" or "authorities".
                   setIsAdmin(payload.roles === 'ADMIN' || payload.roles === 'ROLE_ADMIN');
                }
            } catch (e) {
                localStorage.removeItem('token');
            }
        }
        setLoading(false);
    }, []);

    const login = (token: string) => {
        localStorage.setItem('token', token);
        const payload = JSON.parse(atob(token.split('.')[1]));
        setIsAuthenticated(true);
        setIsAdmin(payload.roles === 'ADMIN' || payload.roles === 'ROLE_ADMIN');
    };

    const logout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        setIsAdmin(false);
    };

    if (loading) return <div>Loading...</div>;

    return (
        <AuthContext.Provider value={{ isAuthenticated, isAdmin, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
