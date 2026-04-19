'use client'
import { WishlistCartProvider } from "@/src/context/WishlistCartContext";

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <WishlistCartProvider>
            {children}
        </WishlistCartProvider>
    );
}
