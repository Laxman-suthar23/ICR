'use client'
import Header from "@/src/components/common/Header";
import Navbar from "@/src/components/common/Navbar";
import { useEffect, useState } from "react";
import { IoArrowUp } from "react-icons/io5";
import { categories } from "@/src/constants/categories";
import { bestSellerProducts } from "@/src/constants/products";
import ProductCard from "@/src/components/common/ProductCard";
import SectionHeader from "@/src/components/common/SectionHeader";
const Home = () => {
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

  const filteredBestSellers = activeCategory === "All"
    ? bestSellerProducts
    : bestSellerProducts.filter(p => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-white pb-28">
      <Header title="ICR" />
      <div className="">
      </div>
      <div className="m-4 rounded-lg p-6 bg-bluez text-white flex flex-row gap-2 justify-between items-center">
        <div className="text-[21px]">Personalized <br />Gifts Collection</div>
        <div className="text-[10px]">Thoughtfully designed pieces <br />that turn your favorite memories <br />into timeless keepsakes.</div>
      </div>
      <div className="m-4 pt-2 flex flex-row gap-4">
        <div className="flex-1/2 px-3 py-4 rounded-lg text-sm border border-gray-200 flex bg-[#F1F5F9] flex-row items-center justify-between">
          <span>Discount <br />40% Days</span>
          <div className="p-2 rotate-45 bg-bluez items-center justify-center rounded-full">
            <IoArrowUp color="white" size={24} />
          </div>
        </div>
        <div className="flex-1/2 px-3 py-4 rounded-lg text-sm border border-gray-200 flex bg-[#F1F5F9] items-center justify-between flex-row">
          <span>Best<br />Choice</span>
          <div className="p-2 rotate-45 bg-bluez items-center justify-center rounded-full">
            <IoArrowUp color="white" size={24} />
          </div>
        </div>
      </div>
      <div className="m-4 py-2 text-2xl font-semibold">Collection</div>
      <div className="flex m-4 flex-row gap-4 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {categories.map((cat) => (
          <button onClick={() => setActiveCategory(cat.name)} key={cat.id} className="flex flex-col items-center gap-2">
            <div className={`w-20 h-20 rounded-full border p-0.5 bg-[#F1F5F9] flex items-center justify-center overflow-hidden transition-all duration-200 ${activeCategory === cat.name ? "border-bluez border-2" : "border-gray-300"
              }`}>
              {cat.img ? (
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover rounded-full" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-[#F1F5F9]" />
              )}
            </div>
            <span className={`text-m font-semibold w-[95px] text-center transition-all duration-200 ${activeCategory === cat.name ? "text-bluez" : "text-gray-600"
              }`}>{cat.name}</span>
          </button>
        ))}
      </div>
      <SectionHeader
        title="Best Seller"
        countdown={{ hours: 4, minutes: 12, seconds: 55 }}
      />
      <div className="grid grid-cols-2 gap-4 px-4">
        {filteredBestSellers.map((product) => (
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

export default Home;