'use client'
import { createContext, useContext, useState, ReactNode } from "react";
import { Product, wishlistProducts } from "@/src/constants/products";

interface CartItem {
    product: Product;
    quantity: number;
}

interface WishlistCartContextType {
    wishlistItems: Product[];
    cartItems: CartItem[];
    wishlistCount: number;
    cartCount: number;
    cartTotal: number;
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    updateCartQuantity: (productId: number, quantity: number) => void;
    addToWishlist: (product: Product) => void;
    removeFromWishlist: (productId: number) => void;
    isInWishlist: (productId: number) => boolean;
    isInCart: (productId: number) => boolean;
}

const WishlistCartContext = createContext<WishlistCartContextType | undefined>(undefined);

export const WishlistCartProvider = ({ children }: { children: ReactNode }) => {
    const [wishlistItems, setWishlistItems] = useState<Product[]>(wishlistProducts);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const wishlistCount = wishlistItems.length;
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    const addToCart = (product: Product) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.product.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: number) => {
        setCartItems(prev => prev.filter(item => item.product.id !== productId));
    };

    const updateCartQuantity = (productId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCartItems(prev =>
            prev.map(item =>
                item.product.id === productId
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    const addToWishlist = (product: Product) => {
        setWishlistItems(prev => {
            if (prev.find(item => item.id === product.id)) return prev;
            return [...prev, product];
        });
    };

    const removeFromWishlist = (productId: number) => {
        setWishlistItems(prev => prev.filter(item => item.id !== productId));
    };

    const isInWishlist = (productId: number) => wishlistItems.some(item => item.id === productId);
    const isInCart = (productId: number) => cartItems.some(item => item.product.id === productId);

    return (
        <WishlistCartContext.Provider value={{
            wishlistItems,
            cartItems,
            wishlistCount,
            cartCount,
            cartTotal,
            addToCart,
            removeFromCart,
            updateCartQuantity,
            addToWishlist,
            removeFromWishlist,
            isInWishlist,
            isInCart,
        }}>
            {children}
        </WishlistCartContext.Provider>
    );
};

export const useWishlistCart = () => {
    const context = useContext(WishlistCartContext);
    if (!context) {
        throw new Error("useWishlistCart must be used within a WishlistCartProvider");
    }
    return context;
};
