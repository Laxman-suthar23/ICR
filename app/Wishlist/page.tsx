'use client'
import { useState, useEffect, useMemo } from "react";
import Navbar from "@/src/components/common/Navbar";
import PageHeader from "@/src/components/common/PageHeader";
import CategoryTabs from "@/src/components/common/CategoryTabs";
import WishlistProductCard from "@/src/components/common/WishlistProductCard";
import { useWishlistCart } from "@/src/context/WishlistCartContext";
import { FiBox, FiCheckCircle } from "react-icons/fi";
import { TbCurrencyRupee } from "react-icons/tb";
import { RiCoupon3Line } from "react-icons/ri";

const categories = [
    { id: 0, name: "All Items" },
    { id: 1, name: "Home Décor" },
    { id: 2, name: "Lighting" },
    { id: 3, name: "Gift" },
];

const Wishlist = () => {
    const { wishlistItems } = useWishlistCart();
    const [activeCategory, setActiveCategory] = useState("All Items");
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

    const filteredItems = useMemo(() => {
        if (activeCategory === "All Items") return wishlistItems;
        return wishlistItems.filter(item => item.category === activeCategory);
    }, [wishlistItems, activeCategory]);

    const totalItems = wishlistItems.length;
    const inStockCount = wishlistItems.filter(p => p.inStock !== false).length;
    const totalValue = wishlistItems.reduce((sum, p) => sum + p.price, 0);
    const totalSavings = wishlistItems.reduce((sum, p) => sum + (p.originalPrice - p.price), 0);

    return (
        <main className="min-h-screen bg-[#F8F9FB]">
            {/* Header */}
            <PageHeader
                title="My Wishlist"
                subtitle={`${totalItems} Items • ${inStockCount} in stock`}
            />

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3 px-4 pt-2 pb-1">
                {/* Total Items */}
                <div className="bg-white rounded-xl p-3.5 flex items-center gap-3 shadow-sm border border-gray-50">
                    <div className="w-10 h-10 rounded-full bg-[#EDE9FE] flex items-center justify-center">
                        <FiBox size={18} color="#4F39F6" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Total Items</span>
                        <span className="text-xl font-extrabold text-[#1a1a2e]">{totalItems}</span>
                    </div>
                </div>

                {/* In Stock */}
                <div className="bg-white rounded-xl p-3.5 flex items-center gap-3 shadow-sm border border-gray-50">
                    <div className="w-10 h-10 rounded-full bg-[#D1FAE5] flex items-center justify-center">
                        <FiCheckCircle size={18} color="#10B981" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">In Stock</span>
                        <span className="text-xl font-extrabold text-[#1a1a2e]">{inStockCount}</span>
                    </div>
                </div>

                {/* Total Value */}
                <div className="bg-white rounded-xl p-3.5 flex items-center gap-3 shadow-sm border border-gray-50">
                    <div className="w-10 h-10 rounded-full bg-[#FEF3C7] flex items-center justify-center">
                        <TbCurrencyRupee size={18} color="#F59E0B" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Total Value</span>
                        <span className="text-xl font-extrabold text-[#1a1a2e]">₹{totalValue.toLocaleString('en-IN')}</span>
                    </div>
                </div>

                {/* Savings */}
                <div className="bg-white rounded-xl p-3.5 flex items-center gap-3 shadow-sm border border-gray-50">
                    <div className="w-10 h-10 rounded-full bg-[#FCE7F3] flex items-center justify-center">
                        <RiCoupon3Line size={18} color="#EC4899" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Savings</span>
                        <span className="text-xl font-extrabold text-[#1a1a2e]">₹{totalSavings.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            </div>

            {/* Category Tabs */}
            <CategoryTabs
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                variant="bordered"
            />

            {/* Product List */}
            <div className="pb-30">
                {filteredItems.length > 0 ? (
                    filteredItems.map(product => (
                        <WishlistProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-16 px-4">
                        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                            <FiBox size={28} color="#9CA3AF" />
                        </div>
                        <p className="text-sm font-semibold text-gray-400">No items in this category</p>
                    </div>
                )}
            </div>

            {/* Bottom Navbar */}
            <div
                className={`fixed bottom-0 left-0 w-full transition-transform duration-300 ${showNavbar ? "translate-y-0" : "translate-y-full"
                    }`}
            >
                <Navbar />
            </div>
        </main>
    );
};

export default Wishlist;
