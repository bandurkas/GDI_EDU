'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
    name: string;
    email: string;
    whatsapp: string;
    country: 'Indonesia' | 'Malaysia';
}

interface UserContextType {
    user: UserProfile;
    setUser: (profile: UserProfile) => void;
    updateField: <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => void;
    isLoaded: boolean;
}

const DEFAULT_PROFILE: UserProfile = {
    name: '',
    email: '',
    whatsapp: '',
    country: 'Indonesia',
};

const UserContext = createContext<UserContextType>({
    user: DEFAULT_PROFILE,
    setUser: () => { },
    updateField: () => { },
    isLoaded: false,
});

const USER_STORAGE_KEY = 'gdi_user_profile';

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUserState] = useState<UserProfile>(DEFAULT_PROFILE);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(USER_STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored) as Partial<UserProfile>;
                setUserState({
                    name: parsed.name ?? '',
                    email: parsed.email ?? '',
                    whatsapp: parsed.whatsapp ?? '',
                    country: parsed.country === 'Malaysia' ? 'Malaysia' : 'Indonesia',
                });
            }
        } catch {
            // Storage unavailable — use defaults
        } finally {
            setIsLoaded(true);
        }
    }, []);

    const setUser = (profile: UserProfile) => {
        setUserState(profile);
        try {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(profile));
        } catch {
            // Storage unavailable — silent fail
        }
    };

    const updateField = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
        setUserState((prev) => {
            const next = { ...prev, [key]: value };
            try {
                localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(next));
            } catch {
                // silent
            }
            return next;
        });
    };

    return (
        <UserContext.Provider value={{ user, setUser, updateField, isLoaded }}>
            {children}
        </UserContext.Provider>
    );
}

export const useUser = () => useContext(UserContext);
