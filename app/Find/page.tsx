'use client'
import Header from "@/src/components/common/Header";
import Navbar from "@/src/components/common/Navbar";
import CategoryTabs from "@/src/components/common/CategoryTabs";
import ProductCard from "@/src/components/common/ProductCard";
import SectionHeader from "@/src/components/common/SectionHeader";
import { useEffect, useState } from "react";
import { categories } from "@/src/constants/categories";
import { bestSellerProducts, moreGiftsProducts } from "@/src/constants/products";

const Find = () => {
    const [showNavbar, setShowNavbar] = useState(true);
    const [activeCategory, setActiveCategory] = useState("All");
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

    const filterTabs = [
        { id: 0, name: "All", href: "/" },
        ...categories.filter(c => c.name !== "All"),
    ];

    const filteredBestSellers = activeCategory === "All"
        ? bestSellerProducts
        : bestSellerProducts.filter(p => p.category === activeCategory);

    const filteredMoreGifts = activeCategory === "All"
        ? moreGiftsProducts
        : moreGiftsProducts.filter(p => p.category === activeCategory);

    return (
        <main className="min-h-screen bg-white pb-28">
            <Header title="ICR Collection" />

            {/* Category Filter Tabs */}
            <CategoryTabs
                categories={filterTabs}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            <SectionHeader
                title="Best Seller"
                countdown={{ hours: 4, minutes: 12, seconds: 55 }}
            />
            <div className="grid grid-cols-2 gap-4 px-4">
                {filteredBestSellers.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            <SectionHeader
                title="More Gifts"
                seeAllHref="/Find"
            />
            <div className="grid grid-cols-2 gap-4 px-4">
                {filteredMoreGifts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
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

export default Find;
