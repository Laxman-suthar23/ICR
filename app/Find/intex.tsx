'use client'
import Navbar from "@/src/components/common/Navbar";
import { useEffect, useState } from "react";

const Find = () => {
    const [showNavbar, setShowNavbar] = useState(true);
    let scrollTimeout:any = null;

    useEffect(() => {
        const handleScroll = () => {
            setShowNavbar(false);

            if (scrollTimeout) clearTimeout(scrollTimeout);

            scrollTimeout = setTimeout(() => {
                setShowNavbar(true);
            }, 150); // show after scroll stops (adjust if needed)
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (
        <main className="min-h-screen bg-white">
            <div className="pb-30">   
                Find page
            </div>

            <div
                className={`fixed bottom-0 left-0 w-full transition-transform duration-300 ${
                    showNavbar ? "translate-y-0" : "translate-y-full"
                }`}
            >
                <Navbar />
            </div>
        </main>
    );
};

export default Find;