'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User } from './types';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    signup: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
    updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem('petnutri_user');
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
        }
        setIsLoading(false);
    }, []);

    const persistUser = useCallback((u: User | null) => {
        setUser(u);
        if (u) localStorage.setItem('petnutri_user', JSON.stringify(u));
        else localStorage.removeItem('petnutri_user');
    }, []);

    const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 800));

        const existingUsers = JSON.parse(localStorage.getItem('petnutri_users') || '[]') as User[];
        const found = existingUsers.find(u => u.email === email);
        if (found) {
            persistUser(found);
            setIsLoading(false);
            return true;
        }

        // Demo: allow any login
        const newUser: User = {
            id: crypto.randomUUID(),
            name: email.split('@')[0],
            email,
            role: email.includes('admin') ? 'admin' : 'user',
            createdAt: new Date().toISOString(),
            preferences: { darkMode: false, notifications: true },
        };
        const users = [...existingUsers, newUser];
        localStorage.setItem('petnutri_users', JSON.stringify(users));
        persistUser(newUser);
        setIsLoading(false);
        return true;
    }, [persistUser]);

    const signup = useCallback(async (name: string, email: string, _password: string): Promise<boolean> => {
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 800));

        const existingUsers = JSON.parse(localStorage.getItem('petnutri_users') || '[]') as User[];
        if (existingUsers.some(u => u.email === email)) {
            setIsLoading(false);
            return false;
        }

        const newUser: User = {
            id: crypto.randomUUID(),
            name,
            email,
            role: email.includes('admin') ? 'admin' : 'user',
            createdAt: new Date().toISOString(),
            preferences: { darkMode: false, notifications: true },
        };
        const users = [...existingUsers, newUser];
        localStorage.setItem('petnutri_users', JSON.stringify(users));
        persistUser(newUser);
        setIsLoading(false);
        return true;
    }, [persistUser]);

    const logout = useCallback(() => {
        persistUser(null);
    }, [persistUser]);

    const updateUser = useCallback((updates: Partial<User>) => {
        if (!user) return;
        const updated = { ...user, ...updates };
        persistUser(updated);
        const users = JSON.parse(localStorage.getItem('petnutri_users') || '[]') as User[];
        const idx = users.findIndex(u => u.id === user.id);
        if (idx >= 0) { users[idx] = updated; localStorage.setItem('petnutri_users', JSON.stringify(users)); }
    }, [user, persistUser]);

    return (
        <AuthContext.Provider value={{ user, isLoading, login, signup, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
