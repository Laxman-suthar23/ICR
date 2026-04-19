'use client'
import { Product } from "@/src/constants/products";
import { FaStar } from "react-icons/fa";

interface ProductCardProps {
    product: Product;
    variant?: 'default' | 'search';
}

const ProductCard = ({ product, variant = 'default' }: ProductCardProps) => {
    const isSearch = variant === 'search';
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const isOutOfStock = product.inStock === false;

    if (isSearch) {
        return (
            <div className="flex flex-col rounded-xl border border-gray-100 overflow-hidden bg-white shadow-sm">
                {/* Image Area */}
                <div className="relative w-full aspect-[4/3] bg-[#F1F5F9]">
                    {product.img ? (
                        <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full bg-[#F1F5F9]" />
                    )}
                    {/* Badges */}
                    <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 items-end">
                        {discount > 0 && (
                            <span className="bg-[#4F39F6] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                                {discount}% OFF
                            </span>
                        )}
                    </div>
                    {isOutOfStock && (
                        <div className="absolute top-2.5 left-2.5">
                            <span className="bg-gray-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                                Out of Stock
                            </span>
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="flex flex-col gap-1.5 p-3">
                    <span className="text-xs font-semibold text-[#1a1a2e] line-clamp-2 leading-tight min-h-[32px]">
                        {product.name}
                    </span>
                    {product.rating && (
                        <div className="flex items-center gap-1">
                            <FaStar size={12} color="#4F39F6" />
                            <span className="text-xs font-semibold text-[#1a1a2e]">{product.rating}</span>
                            {product.reviews && (
                                <span className="text-[10px] text-gray-400">({product.reviews})</span>
                            )}
                        </div>
                    )}
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#1a1a2e]">
                            ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-gray-400 line-through">
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                    </div>
                    {isOutOfStock ? (
                        <button className="mt-1 w-full py-2 rounded-full border border-gray-300 text-xs font-semibold text-gray-400 bg-white cursor-not-allowed">
                            Notify Me
                        </button>
                    ) : (
                        <button className="mt-1 w-full py-2 rounded-full bg-[#1a1a2e] text-white text-xs font-semibold hover:bg-[#2a2a3e] transition-colors">
                            Add to Cart
                        </button>
                    )}
                </div>
            </div>
        );
    }

    // Default variant
    return (
        <div className="flex flex-col gap-3">
            <div className="w-full aspect-square rounded-lg bg-[#F1F5F9] border border-gray-100 flex items-center justify-center overflow-hidden">
                {product.img ? (
                    <img src={product.img} alt={product.name} className="w-full h-full object-cover rounded-2xl" />
                ) : (
                    <div className="w-full h-full rounded-2xl bg-[#F1F5F9]" />
                )}
            </div>
            <div className="flex flex-col gap-2 px-1">
                <span className="text-xs font-medium line-clamp-1">{product.name}</span>
                <div className="flex flex-row items-center gap-2">
                    <span className="text-xs text-black">₹{product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;

