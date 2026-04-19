'use client'
import { Product } from "@/src/constants/products";
import { FaStar } from "react-icons/fa";
import { IoTrendingUp } from "react-icons/io5";
import { FiShare2, FiShoppingBag } from "react-icons/fi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import { useWishlistCart } from "@/src/context/WishlistCartContext";

interface WishlistProductCardProps {
    product: Product;
}

const WishlistProductCard = ({ product }: WishlistProductCardProps) => {
    const { addToCart, removeFromWishlist, isInCart } = useWishlistCart();
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const savings = product.originalPrice - product.price;
    const isOutOfStock = product.inStock === false;
    const alreadyInCart = isInCart(product.id);

    return (
        <div className="flex flex-col rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-sm mx-4 mb-4">
            {/* Image Area */}
            <div className="relative w-full aspect-[4/3] bg-[#F1F5F9]">
                {product.img ? (
                    <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] to-[#E2E8F0]" />
                )}

                {/* Discount Badge - Top Left */}
                {discount > 0 && (
                    <div className="absolute top-3 left-3">
                        <span className="bg-[#4F39F6] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md">
                            {discount}% OFF
                        </span>
                    </div>
                )}

                {/* Stock Badge - Top Right */}
                {!isOutOfStock && (
                    <div className="absolute top-3 right-3">
                        <span className="bg-[#10B981] text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M8.5 3L4 7.5L1.5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            IN STOCK
                        </span>
                    </div>
                )}
                {isOutOfStock && (
                    <div className="absolute top-3 right-3">
                        <span className="bg-gray-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-md">
                            OUT OF STOCK
                        </span>
                    </div>
                )}

                {/* Trending Badge - Bottom Left */}
                {product.trending && (
                    <div className="absolute bottom-3 left-3">
                        <span className="bg-white/90 backdrop-blur-sm text-[#4F39F6] text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                            <IoTrendingUp size={12} />
                            TRENDING
                        </span>
                    </div>
                )}

                {/* Price Drop Badge */}
                {discount > 0 && (
                    <div className="absolute bottom-3 right-3">
                        <span className="bg-white/90 backdrop-blur-sm text-gray-600 text-[10px] font-medium px-2.5 py-1 rounded-full shadow-sm">
                            ↓ Price dropped 28 ago
                        </span>
                    </div>
                )}
            </div>

            {/* Action Icons Row */}
            <div className="flex justify-end items-center gap-2 px-3 pt-3 pb-1">
                <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="w-9 h-9 rounded-full bg-[#4F39F6] flex items-center justify-center shadow-md transition-transform active:scale-95"
                >
                    <FaHeart size={14} color="white" />
                </button>
                <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center transition-transform active:scale-95">
                    <FiShare2 size={14} color="#6B7280" />
                </button>
                <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center transition-transform active:scale-95">
                    <BsThreeDotsVertical size={14} color="#6B7280" />
                </button>
            </div>

            {/* Product Info */}
            <div className="flex flex-col gap-2 px-4 pb-4 pt-1">
                {/* Category */}
                <span className="text-[11px] font-semibold text-[#4F39F6]">{product.category}</span>

                {/* Product Name */}
                <span className="text-sm font-bold text-[#1a1a2e] leading-tight">
                    {product.name}
                </span>

                {/* Description */}
                <span className="text-[11px] text-gray-400">3D Acrylic with 18 Colors</span>

                {/* Rating */}
                {product.rating && (
                    <div className="flex items-center gap-1.5">
                        <FaStar size={13} color="#F59E0B" />
                        <span className="text-xs font-bold text-[#1a1a2e]">{product.rating}</span>
                        {product.reviews && (
                            <span className="text-[11px] text-gray-400">({product.reviews} reviews)</span>
                        )}
                    </div>
                )}

                {/* Price Row */}
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg font-extrabold text-[#1a1a2e]">
                        ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                    {savings > 0 && (
                        <span className="bg-[#10B981] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                            Save ₹{savings.toLocaleString('en-IN')}
                        </span>
                    )}
                </div>

                {/* Add to Cart Button */}
                {isOutOfStock ? (
                    <button className="mt-2 w-full py-3 rounded-full border-2 border-gray-200 text-sm font-bold text-gray-400 bg-white cursor-not-allowed">
                        Out of Stock
                    </button>
                ) : alreadyInCart ? (
                    <button className="mt-2 w-full py-3 rounded-full bg-[#10B981] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 5L6.5 11.5L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Added to Cart
                    </button>
                ) : (
                    <button
                        onClick={() => addToCart(product)}
                        className="mt-2 w-full py-3 rounded-full bg-[#4F39F6] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:bg-[#3d2cc4] transition-all active:scale-[0.98] cursor-pointer"
                    >
                        <FiShoppingBag size={16} />
                        Add to Cart
                    </button>
                )}
            </div>
        </div>
    );
};

export default WishlistProductCard;
