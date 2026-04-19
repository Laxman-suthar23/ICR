'use client'
import { CiCalendar } from "react-icons/ci";
import { FiHome } from "react-icons/fi";
import { LuMessageCircle } from "react-icons/lu";
import { CiSearch } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { name: "Cart", href: "/Cart", icon: CiCalendar, strokeWidth: 1 },
    { name: "Contact", href: "/Contact", icon: LuMessageCircle },
    { name: "Home", href: "/", icon: FiHome },
    { name: "Find", href: "/Find", icon: CiSearch, strokeWidth: 1 },
    { name: "Profile", href: "/Profile", icon: CgProfile },
];

const Navbar = () => {
    const pathname = usePathname();

    return (
        <nav className="p-4">
            <div className="bg-[#4F39F6] flex flex-row justify-between h-20 items-center p-3 rounded-3xl">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link key={item.name} href={item.href}>
                            <div className="relative flex flex-col items-center gap-1 w-16 py-2 rounded-2xl">
                                {isActive && (
                                    <motion.div
                                        layoutId="navbar-active-pill"
                                        className="absolute inset-0 bg-white rounded-2xl"
                                        transition={{
                                            type: "spring",
                                            stiffness: 350,
                                            damping: 30,
                                        }}
                                    />
                                )}
                                <motion.span
                                    layout
                                    transition={{
                                        type: "spring",
                                        stiffness: 350,
                                        damping: 30,
                                    }}
                                    className="relative z-10"
                                >
                                    <Icon
                                        size={24}
                                        color={isActive ? "#4F39F6" : "#d1cbcb"}
                                        {...(item.strokeWidth ? { strokeWidth: item.strokeWidth } : {})}
                                    />
                                </motion.span>
                                <AnimatePresence>
                                    {isActive && (
                                        <motion.span
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 350,
                                                damping: 30,
                                            }}
                                            className="relative z-10 text-[#4F39F6] text-xs font-semibold whitespace-nowrap overflow-hidden"
                                        >
                                            {item.name}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default Navbar;