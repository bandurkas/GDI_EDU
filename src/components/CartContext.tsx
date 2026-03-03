'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ensureGuestSession } from '@/lib/guestSession';

export interface CartItem {
    tierId: string;
    courseSlug: string;
    courseTitle: string;
    priceIDR: number;
    priceMYR: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (tierId: string) => void;
    clearCart: () => void;
    isInCart: (tierId: string) => boolean;
}

const CartContext = createContext<CartContextType>({
    cart: [],
    addToCart: () => { },
    removeFromCart: () => { },
    clearCart: () => { },
    isInCart: () => false,
});

const CART_STORAGE_KEY = 'gdi_cart';

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);

    // Load from localStorage on mount + ensure guest session exists
    useEffect(() => {
        ensureGuestSession();
        try {
            const stored = localStorage.getItem(CART_STORAGE_KEY);
            if (stored) setCart(JSON.parse(stored));
        } catch {
            // Storage unavailable or corrupted — start fresh
        }
    }, []);

    // Persist every cart change to localStorage
    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        } catch {
            // Storage unavailable — silent fail
        }
    }, [cart]);

    const addToCart = useCallback((item: CartItem) => {
        setCart((prev) => {
            // Avoid duplicates — replace if same tierId
            const without = prev.filter((c) => c.tierId !== item.tierId);
            return [...without, item];
        });
    }, []);

    const removeFromCart = useCallback((tierId: string) => {
        setCart((prev) => prev.filter((c) => c.tierId !== tierId));
    }, []);

    const clearCart = useCallback(() => {
        setCart([]);
    }, []);

    const isInCart = useCallback(
        (tierId: string) => cart.some((c) => c.tierId === tierId),
        [cart],
    );

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, isInCart }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
