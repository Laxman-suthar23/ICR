'use client'
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";
import Link from "next/link";
import SearchOverlay from "./SearchOverlay";
import { useWishlistCart } from "@/src/context/WishlistCartContext";

interface HeaderProps {
    title: string;
}
const Header = ({ title }: HeaderProps) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { wishlistCount, cartCount } = useWishlistCart();
    return (
        <>
            <header className="h-20 ">
                <div className="fixed bg-white top-0 left-0 right-0 z-50">
                    <div className="flex flex-row mt-4 p-4 justify-between">
                        <div className="flex-1/2 flex items-center">
                            <div className="text-2xl font-nunito font-bold">
                                <span>{title}</span>
                            </div>
                        </div>
                        <div className="flex-1/2 flex flex-row justify-between items-center">
                            <button onClick={() => setIsSearchOpen(true)} className="cursor-pointer">
                                <CiSearch strokeWidth={1} color="#404040" size={20} />
                            </button>
                            <Link href="/Wishlist" className="relative">
                                <FaRegHeart color="#404040" size={20} />
                                {wishlistCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-[#4F39F6] text-white text-[10px] font-bold min-w-[23px] h-[23px] flex items-center justify-center rounded-full">
                                        {wishlistCount}
                                    </span>
                                )}
                            </Link>
                            <Link href="/Cart" className="relative">
                                <FiShoppingBag color="#404040" size={20} />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-[#4F39F6] text-white text-[10px] font-bold min-w-[23px] h-[23px] flex items-center justify-center rounded-full">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                            <button className="bg-[#4F39F6] rounded-lg text-white text-sm px-3 py-3" >Sign In</button>
                        </div>
                    </div>
                </div>
            </header>
            <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
};
export default Header;
