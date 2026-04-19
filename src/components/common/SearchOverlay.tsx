'use client'
import { useState, useEffect, useRef, useMemo } from "react";
import { IoArrowBack } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { TbTrendingUp } from "react-icons/tb";
import { TbAdjustmentsHorizontal } from "react-icons/tb";
import { MdOutlineWatchLater } from "react-icons/md";
import { trendingSearches } from "@/src/constants/searchData";
import { bestSellerProducts, moreGiftsProducts, Product } from "@/src/constants/products";
import ProductCard from "./ProductCard";

const RECENT_SEARCHES_KEY = "icr_recent_searches";
const MAX_RECENT = 5;
const PRODUCTS_PER_PAGE = 4;

const allProducts: Product[] = [...bestSellerProducts, ...moreGiftsProducts];

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

const SearchOverlay = ({ isOpen, onClose }: SearchOverlayProps) => {
    const [query, setQuery] = useState("");
    const [recentSearches, setRecentSearches] = useState<string[]>([]);
    const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE);
    const inputRef = useRef<HTMLInputElement>(null);

    // Load recent searches from localStorage
    useEffect(() => {
        if (isOpen) {
            const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
            if (stored) {
                try {
                    setRecentSearches(JSON.parse(stored));
                } catch {
                    setRecentSearches([]);
                }
            }
            setTimeout(() => inputRef.current?.focus(), 100);
        } else {
            setQuery("");
            setVisibleCount(PRODUCTS_PER_PAGE);
        }
    }, [isOpen]);

    // Reset visible count when query changes
    useEffect(() => {
        setVisibleCount(PRODUCTS_PER_PAGE);
    }, [query]);

    // Live filtered results — split query into words and match any
    const filteredProducts = useMemo(() => {
        const trimmed = query.trim().toLowerCase();
        if (!trimmed) return [];
        const words = trimmed.split(/\s+/).filter(w => w.length > 0);
        return allProducts.filter((p) => {
            const name = p.name.toLowerCase();
            const category = p.category.toLowerCase();
            return words.some(word => name.includes(word) || category.includes(word));
        });
    }, [query]);

    const visibleProducts = filteredProducts.slice(0, visibleCount);
    const hasMore = visibleCount < filteredProducts.length;

    const saveSearch = (term: string) => {
        const trimmed = term.trim();
        if (!trimmed) return;
        const updated = [trimmed, ...recentSearches.filter(s => s !== trimmed)].slice(0, MAX_RECENT);
        setRecentSearches(updated);
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            saveSearch(query);
        }
    };

    const handleTagClick = (term: string) => {
        setQuery(term);
        saveSearch(term);
    };

    const handleRecentClick = (term: string) => {
        setQuery(term);
        saveSearch(term);
    };

    const handleClearQuery = () => {
        setQuery("");
        inputRef.current?.focus();
    };

    if (!isOpen) return null;

    const hasQuery = query.trim().length > 0;

    return (
        <div
            className={`fixed inset-0 bg-white z-[60] flex flex-col transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
                }`}
        >
            {/* Search Header */}
            <div className="flex items-center gap-3 px-4 pt-6 pb-3">
                <button
                    onClick={onClose}
                    className="p-1 rounded-full transition-colors"
                >
                    <IoArrowBack size={22} color="#1a1a2e" />
                </button>
                <form onSubmit={handleSubmit} className="flex-1">
                    <div className="flex items-center bg-[#f5f5fa] rounded-full px-4 py-3 border border-[#e8e8f0]">
                        <CiSearch strokeWidth={1} color="#9e9eb8" size={20} />
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search for products..."
                            className="flex-1 ml-3 bg-transparent text-sm text-[#1a1a2e] placeholder-[#9e9eb8] outline-none"
                        />
                        {hasQuery && (
                            <button type="button" onClick={handleClearQuery} className="ml-2">
                                <IoClose size={18} color="#9e9eb8" />
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto pb-8">

                {/* Search Results */}
                {hasQuery && (
                    <div>
                        {/* Filters bar */}
                        <div className="flex items-center justify-between px-5 py-3">
                            <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-200 bg-white text-sm text-[#1a1a2e] font-medium">
                                <TbAdjustmentsHorizontal size={16} />
                                Filters
                            </button>
                            <span className="text-sm text-gray-400">
                                {filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""}
                            </span>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="px-4">
                                <div className="grid grid-cols-2 gap-3">
                                    {visibleProducts.map((product) => (
                                        <ProductCard key={product.id} product={product} variant="search" />
                                    ))}
                                </div>

                                {/* Load More */}
                                {hasMore && (
                                    <div className="flex justify-center mt-6">
                                        <button
                                            onClick={() => setVisibleCount(prev => prev + PRODUCTS_PER_PAGE)}
                                            className="px-8 py-3 rounded-full border border-gray-300 text-sm font-semibold text-[#1a1a2e] hover:bg-gray-50 transition-colors"
                                        >
                                            Load More Products
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-16 px-5">
                                <CiSearch strokeWidth={1} color="#d1d5db" size={48} />
                                <p className="text-sm text-gray-400 mt-4">No products found for &quot;{query.trim()}&quot;</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Trending & Recent (shown when input is empty) */}
                {!hasQuery && (
                    <div className="px-5">
                        {/* Trending Searches */}
                        <div className="mb-8">
                            <div className="flex items-center gap-2 mb-4">
                                <TbTrendingUp size={20} color="#6b7280" />
                                <h3 className="text-base font-bold text-[#1a1a2e]">Trending Searches</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {trendingSearches.map((term) => (
                                    <button
                                        key={term}
                                        onClick={() => handleTagClick(term)}
                                        className="px-4 py-2 bg-[#f3f3f8] text-[#3a3a4a] text-sm rounded-full border border-[#e8e8f0] hover:bg-[#eaeaf0] transition-colors"
                                    >
                                        {term}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Recent Searches */}
                        {recentSearches.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <MdOutlineWatchLater size={20} color="#6b7280" />
                                    <h3 className="text-base font-bold text-[#1a1a2e]">Recent Searches</h3>
                                </div>
                                <div className="flex flex-col gap-1">
                                    {recentSearches.map((term, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleRecentClick(term)}
                                            className="flex items-center justify-between w-full px-4 py-3.5 bg-[#fafafc] rounded-xl hover:bg-[#f0f0f5] transition-colors"
                                        >
                                            <span className="text-sm text-[#3a3a4a]">{term}</span>
                                            <CiSearch strokeWidth={1} color="#9e9eb8" size={18} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchOverlay;
