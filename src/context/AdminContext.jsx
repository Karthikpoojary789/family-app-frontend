import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminLogin as loginApi, logout as logoutApi } from '../services/api';

const AdminContext = createContext();

export function AdminProvider({ children }) {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            // For demo, we assume tag is valid if token exists. 
            // In real app, we would verify with /api/auth/me
            setAdmin({ role: 'admin', user: { name: 'Administrator' } });
        }
        setLoading(false);
    }, []);

    const login = async (credentials) => {
        const data = await loginApi(credentials);
        setAdmin({ role: 'admin', user: data.admin });
        return data;
    };

    const logout = () => {
        logoutApi();
        setAdmin(null);
    };

    return (
        <AdminContext.Provider value={{ admin, login, logout, isAdmin: !!admin, loading }}>
            {children}
        </AdminContext.Provider>
    );
}

export const useAdmin = () => useContext(AdminContext);
