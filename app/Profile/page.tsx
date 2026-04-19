'use client'
import Navbar from "@/src/components/common/Navbar";
import PageHeader from "@/src/components/common/PageHeader";
import ProfileCard from "@/src/components/common/ProfileCard";
import CategoryTabs from "@/src/components/common/CategoryTabs";
import SectionHeader from "@/src/components/common/SectionHeader";
import QuickActionItem from "@/src/components/common/QuickActionItem";
import OrderCard from "@/src/components/common/OrderCard";
import AddressCard from "@/src/components/common/AddressCard";
import PaymentCard from "@/src/components/common/PaymentCard";
import SettingsItem from "@/src/components/common/SettingsItem";
import { IoAdd } from "react-icons/io5";
import { FiUser, FiBell, FiLock, FiHelpCircle, FiInfo, FiLogOut, FiHeadphones } from "react-icons/fi";
import { useEffect, useState } from "react";
import { BsBoxSeam } from "react-icons/bs";
import { GoHeart, GoLocation } from "react-icons/go";
import { GrLocation } from "react-icons/gr";

const profileTabs = [
    { id: 1, name: "Overview" },
    { id: 2, name: "Orders" },
    { id: 3, name: "Addresses" },
    { id: 4, name: "Payment" },
    { id: 5, name: "Settings" },
];

const quickActions = [
    { icon: BsBoxSeam, label: "Track Orders", href: "/Orders" },
    { icon: GoHeart, label: "View Wishlist", href: "/Wishlist" },
    { icon: GrLocation, label: "Manage Addresses", href: "/Addresses" },
];

const recentOrders = [
    {
        productName: "Custom Wooden Frame + 2 more",
        status: "Delivered",
        statusColor: "#22c55e",
        date: "Nov 5, 2024",
        orderId: "#ORD-2024-1234",
        price: "₹3,298",
    },
    {
        productName: "Personalized LED Name Lamp",
        status: "In Transit",
        statusColor: "#3b82f6",
        date: "Nov 1, 2024",
        orderId: "#ORD-2024-1233",
        price: "₹1,799",
    },
    {
        productName: "Photo Crystal Cube + 1 more",
        status: "Processing",
        statusColor: "#f59e0b",
        date: "Oct 28, 2024",
        orderId: "#ORD-2024-1232",
        price: "₹2,599",
    },
];

const initialAddresses = [
    {
        id: 1,
        label: "Home",
        isDefault: true,
        name: "John Doe",
        street: "123 Main Street, Apartment 4B",
        city: "Mumbai, Maharashtra - 400001",
        phone: "+91 98765 43210",
    },
    {
        id: 2,
        label: "Work",
        isDefault: false,
        name: "John Doe",
        street: "456 Business Park, Floor 5",
        city: "Mumbai, Maharashtra - 400002",
        phone: "+91 98765 43210",
    },
    {
        id: 3,
        label: "Other",
        isDefault: false,
        name: "Jane Doe",
        street: "789 Family Street, Villa 2",
        city: "Pune, Maharashtra - 411001",
        phone: "+91 98765 43211",
    },
];

const initialPaymentMethods = [
    {
        id: 1,
        type: "Visa",
        detail: "**** **** **** 4532",
        expiry: "12/26",
        isDefault: true,
    },
    {
        id: 2,
        type: "Mastercard",
        detail: "**** **** **** 8721",
        expiry: "08/25",
        isDefault: false,
    },
    {
        id: 3,
        type: "UPI",
        detail: "john.doe@paytm",
        isDefault: false,
    },
];

const Profile = () => {
    const [showNavbar, setShowNavbar] = useState(true);
    const [activeTab, setActiveTab] = useState("Overview");
    const [addresses, setAddresses] = useState(initialAddresses);
    const [paymentMethods, setPaymentMethods] = useState(initialPaymentMethods);
    let scrollTimeout: any = null;

    const handleSetDefault = (id: number) => {
        setAddresses(prev =>
            prev.map(addr => ({
                ...addr,
                isDefault: addr.id === id,
            }))
        );
    };

    const handleRemoveAddress = (id: number) => {
        setAddresses(prev => prev.filter(addr => addr.id !== id));
    };

    const handleSetDefaultPayment = (id: number) => {
        setPaymentMethods(prev =>
            prev.map(pm => ({
                ...pm,
                isDefault: pm.id === id,
            }))
        );
    };

    const handleRemovePayment = (id: number) => {
        setPaymentMethods(prev => prev.filter(pm => pm.id !== id));
    };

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
        <main className="min-h-screen bg-white">
            <PageHeader title="Profile" />

            <div className="pb-28">
                <ProfileCard
                    name="John Doe"
                    email="john.doe@example.com"
                    memberSince="Member since January 2024"
                    orders={24}
                    totalSpent="₹48.8k"
                    points={1250}
                />

                <CategoryTabs
                    categories={profileTabs}
                    activeCategory={activeTab}
                    onCategoryChange={setActiveTab}
                    variant="plain"
                />
                {activeTab === "Overview" && (
                    <div>
                        {/* Quick Actions */}
                        <div className="px-4">
                            <h3 className="text-lg font-bold text-[#1a1a2e] mb-3">Quick Actions</h3>
                            <div className="flex flex-col gap-3">
                                {quickActions.map((action, index) => (
                                    <QuickActionItem
                                        key={index}
                                        icon={action.icon}
                                        label={action.label}
                                        href={action.href}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Recent Orders */}
                        <div className="mt-4">
                            <SectionHeader title="Recent Orders" seeAllHref="/Orders" />
                            <div className="px-4 flex flex-col gap-3">
                                {recentOrders.map((order, index) => (
                                    <OrderCard
                                        key={index}
                                        productName={order.productName}
                                        status={order.status}
                                        statusColor={order.statusColor}
                                        date={order.date}
                                        orderId={order.orderId}
                                        price={order.price}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Orders Tab Content */}
                {activeTab === "Orders" && (
                    <div className="px-4">
                        <div className="flex flex-col gap-3">
                            {recentOrders.map((order, index) => (
                                <OrderCard
                                    key={index}
                                    productName={order.productName}
                                    status={order.status}
                                    statusColor={order.statusColor}
                                    date={order.date}
                                    orderId={order.orderId}
                                    price={order.price}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Addresses Tab Content */}
                {activeTab === "Addresses" && (
                    <div className="px-4">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-[#1a1a2e]">Saved Addresses</h3>
                            <button className="flex items-center gap-1.5 bg-bluez text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity">
                                <IoAdd size={18} />
                                Add
                            </button>
                        </div>
                        <div className="flex flex-col gap-4">
                            {addresses.map((addr) => (
                                <AddressCard
                                    key={addr.id}
                                    label={addr.label}
                                    isDefault={addr.isDefault}
                                    name={addr.name}
                                    street={addr.street}
                                    city={addr.city}
                                    phone={addr.phone}
                                    onSetDefault={() => handleSetDefault(addr.id)}
                                    onRemove={() => handleRemoveAddress(addr.id)}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Payment Tab Content */}
                {activeTab === "Payment" && (
                    <div className="px-4">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-[#1a1a2e]">Payment Methods</h3>
                            <button className="flex items-center gap-1.5 bg-bluez text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity">
                                <IoAdd size={18} />
                                Add
                            </button>
                        </div>
                        <div className="flex flex-col gap-4">
                            {paymentMethods.map((pm) => (
                                <PaymentCard
                                    key={pm.id}
                                    type={pm.type}
                                    detail={pm.detail}
                                    expiry={pm.expiry}
                                    isDefault={pm.isDefault}
                                    onSetDefault={() => handleSetDefaultPayment(pm.id)}
                                    onRemove={() => handleRemovePayment(pm.id)}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Settings Tab Content */}
                {activeTab === "Settings" && (
                    <div className="px-4">
                        <h3 className="text-lg font-bold text-[#1a1a2e] mb-3">Account</h3>
                        <div className="flex flex-col rounded-2xl border overflow-hidden border-boundry">
                            <SettingsItem
                                icon={FiUser}
                                title="Edit Profile"
                                subtitle="Update your information"
                            />
                            <div className="border-t border-boundry"></div>
                            <SettingsItem
                                icon={FiBell}
                                title="Notifications"
                                subtitle="Manage notifications"
                            />
                            <div className="border-t border-boundry"></div>
                            <SettingsItem
                                icon={FiLock}
                                title="Security"
                                subtitle="Password & privacy"
                            />
                            <div className="border-t border-boundry"></div>
                            <SettingsItem
                                icon={FiHeadphones}
                                title="Contact Support"
                                subtitle="Get assistance"
                            />
                            <div className="border-t border-boundry"></div>
                            <SettingsItem
                                icon={FiInfo}
                                title="About Us"
                                subtitle="Our story & values"
                                href="/AboutUs"
                            />
                        </div>

                        <button className="w-full mt-6 flex items-center justify-center gap-2 py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-[#1a1a2e] hover:bg-gray-50 transition-colors">
                            <FiLogOut size={18} />
                            Logout
                        </button>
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

export default Profile;
