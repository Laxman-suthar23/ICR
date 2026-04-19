'use client'
import Navbar from "@/src/components/common/Navbar";
import PageHeader from "@/src/components/common/PageHeader";
import { useWishlistCart } from "@/src/context/WishlistCartContext";
import { useEffect, useState } from "react";
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import Link from "next/link";

const Cart = () => {
    const { cartItems, cartCount, cartTotal, removeFromCart, updateCartQuantity } = useWishlistCart();
    const [showNavbar, setShowNavbar] = useState(true);
    let scrollTimeout: any = null;

    useEffect(() => {
        const handleScroll = () => {
            setShowNavbar(false);
            if (scrollTimeout) clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                setShowNavbar(true);
            }, 150);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <main className="min-h-screen bg-[#F8F9FB]">
            <PageHeader title="My Cart" subtitle={`${cartCount} item${cartCount !== 1 ? 's' : ''}`} />

            <div className="pb-30">
                {cartItems.length > 0 ? (
                    <>
                        {/* Cart Items */}
                        <div className="flex flex-col gap-3 px-4 pt-2">
                            {cartItems.map(({ product, quantity }) => (
                                <div key={product.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-50 flex gap-3">
                                    {/* Product Image */}
                                    <div className="w-20 h-20 rounded-lg bg-[#F1F5F9] flex-shrink-0 overflow-hidden">
                                        {product.img ? (
                                            <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0]" />
                                        )}
                                    </div>

                                    {/* Product Info */}
                                    <div className="flex-1 flex flex-col justify-between min-w-0">
                                        <div>
                                            <span className="text-xs font-bold text-[#1a1a2e] line-clamp-1">{product.name}</span>
                                            <span className="text-[10px] text-[#4F39F6] font-semibold block">{product.category}</span>
                                        </div>
                                        <div className="flex items-center justify-between mt-1">
                                            <span className="text-sm font-extrabold text-[#1a1a2e]">
                                                ₹{(product.price * quantity).toLocaleString('en-IN')}
                                            </span>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => updateCartQuantity(product.id, quantity - 1)}
                                                    className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center active:scale-95 transition-transform"
                                                >
                                                    <FiMinus size={12} />
                                                </button>
                                                <span className="text-xs font-bold min-w-[16px] text-center">{quantity}</span>
                                                <button
                                                    onClick={() => updateCartQuantity(product.id, quantity + 1)}
                                                    className="w-7 h-7 rounded-full bg-[#4F39F6] text-white flex items-center justify-center active:scale-95 transition-transform"
                                                >
                                                    <FiPlus size={12} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Remove Button */}
                                    <button
                                        onClick={() => removeFromCart(product.id)}
                                        className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center self-start flex-shrink-0 active:scale-95 transition-transform"
                                    >
                                        <FiTrash2 size={14} color="#EF4444" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Cart Summary */}
                        <div className="mx-4 mt-4 bg-white rounded-xl p-4 shadow-sm border border-gray-50">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-gray-400">Subtotal ({cartCount} items)</span>
                                <span className="text-sm font-bold text-[#1a1a2e]">₹{cartTotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xs text-gray-400">Delivery</span>
                                <span className="text-sm font-bold text-[#10B981]">FREE</span>
                            </div>
                            <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                                <span className="text-sm font-bold text-[#1a1a2e]">Total</span>
                                <span className="text-lg font-extrabold text-[#4F39F6]">₹{cartTotal.toLocaleString('en-IN')}</span>
                            </div>
                            <button className="mt-4 w-full py-3.5 rounded-full bg-[#4F39F6] text-white text-sm font-bold shadow-lg hover:bg-[#3d2cc4] transition-all active:scale-[0.98]">
                                Proceed to Checkout
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 px-4">
                        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-5">
                            <FiShoppingBag size={32} color="#9CA3AF" />
                        </div>
                        <p className="text-base font-bold text-[#1a1a2e] mb-1">Your cart is empty</p>
                        <p className="text-xs text-gray-400 mb-6">Add items from your wishlist to get started</p>
                        <Link
                            href="/Wishlist"
                            className="px-6 py-3 rounded-full bg-[#4F39F6] text-white text-sm font-bold shadow-md hover:bg-[#3d2cc4] transition-all"
                        >
                            Browse Wishlist
                        </Link>
                    </div>
                )}
            </div>

            <div
                className={`fixed bottom-0 left-0 w-full transition-transform duration-300 ${showNavbar ? "translate-y-0" : "translate-y-full"
                    }`}
            >
                <Navbar />
            </div>
        </main>
    );
};

export default Cart;
