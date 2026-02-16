'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            if (session?.user) fetchProfile(session.user.id);
            else setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            if (session?.user) fetchProfile(session.user.id);
            else {
                setProfile(null);
                setLoading(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (userId) => {
        try {
            const { data, error } = await supabase
                .from('users_profile')
                .select('*')
                .eq('id', userId)
                .single();

            if (!error && data) {
                setProfile(data);
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        await supabase.auth.signOut();
        setProfile(null);
    };

    const loginAsMaker = () => {
        const mockUser = { id: 'mock-maker-id', email: 'maker@example.com' };
        const mockProfile = { id: 'mock-maker-id', role: 'maker', full_name: 'Ibu Maker' };
        setUser(mockUser);
        setProfile(mockProfile);
        setSession({ user: mockUser });
    };

    const loginAsSeller = () => {
        const mockUser = { id: 'mock-seller-id', email: 'seller@example.com' };
        const mockProfile = { id: 'mock-seller-id', role: 'seller', full_name: 'Pak Seller' };
        setUser(mockUser);
        setProfile(mockProfile);
        setSession({ user: mockUser });
    };

    return (
        <AuthContext.Provider value={{ user, session, profile, loading, signOut, loginAsMaker, loginAsSeller }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
