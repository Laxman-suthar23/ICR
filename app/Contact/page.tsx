'use client'
import Navbar from "@/src/components/common/Navbar";
import PageHeader from "@/src/components/common/PageHeader";
import { useEffect, useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { GoLocation } from "react-icons/go";
import { LuMessageCircle } from "react-icons/lu";
import { FiHome, FiSearch } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { FaGithub, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { LuSend } from "react-icons/lu";
import { FiFacebook } from "react-icons/fi";
import { FiYoutube } from "react-icons/fi";
import { MdOutlineChatBubbleOutline } from "react-icons/md";
import { GrLocation } from "react-icons/gr";
import { LuTwitter } from "react-icons/lu";
const contactInfo = [
    {
        icon: MdOutlineEmail,
        label: "Email Us",
        detail: "hello@crousom.com",
        color: "#4F39F6",
    },
    {
        icon: FiPhone,
        label: "Call Us",
        detail: "+91 9876543210",
        color: "#4F39F6",
    },
    {
        icon: GrLocation,
        label: "Visit Us",
        detail: "24 Park Lane, London SW1A 1AA",
        color: "#4F39F6",
    },
    {
        icon: MdOutlineChatBubbleOutline,
        label: "Chat With Us",
        detail: "Available Mon-Fri, 9am-6pm",
        color: "#4F39F6",
    },
];

// const quickTabs = [
//     { icon: IoChatbubbleEllipsesOutline, active: true },
//     { icon: LuMessageCircle, active: true },
//     { icon: FiHome, active: false },
//     { icon: FiSearch, active: false },
//     { icon: CgProfile, active: false },
// ];

const socialLinks = [
    { icon: FiFacebook },
    { icon: FaInstagram },
    { icon: LuTwitter },
    { icon: FiYoutube },
];

const Contact = () => {
    const [showNavbar, setShowNavbar] = useState(true);
    const [activeTab, setActiveTab] = useState(0);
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
        <main className="min-h-screen">
            <PageHeader title="Contact Us" subtitle="We'd love to hear from you" />

            <div className="pb-24 px-4">
                <section className="mt-4">
                    <h2 className="text-2xl font-bold text-[#1a1a2e]">Get in Touch</h2>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                        Have questions about our handcrafted <br />products or need help with customization?<br />
                        We&apos;re here to help!
                    </p>
                </section>
                <section className="mt-6 flex flex-col gap-4">
                    {contactInfo.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-4 flex flex-col gap-4 items-start border border-boundry"
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center bg-[#EEF2FF] justify-center shrink-0"
                                >
                                    <Icon size={22} color={item.color} />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="font-semibold text-[#1a1a2e] text-sm">{item.label}</p>
                                    <p className="text-xs text-gray-400 mt-0.5">{item.detail}</p>
                                </div>
                            </div>
                        );
                    })}
                </section>
                <div className="my-4" />
                <section className="bg-[#1a1a2e] rounded-3xl p-6 text-white">
                    <h3 className="text-lg font-bold mb-4">Business Hours</h3>
                    <div className="flex flex-col gap-2.5">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-300">Monday - Friday</span>
                            <span className="font-semibold">9:00 AM - 6:00 PM</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-300">Saturday</span>
                            <span className="font-semibold">10:00 AM - 4:00 PM</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-300">Sunday</span>
                            <span className="font-semibold">Closed</span>
                        </div>
                    </div>
                    <div className="mt-6 border-t border-white/10">
                        <p className="text-sm font-semibold mb-3 mt-3">Follow Us</p>
                        <div className="flex flex-row gap-3">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <button
                                        key={index}
                                        className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                                    >
                                        <Icon size={18} color="white" />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>
                <section className="bg-white rounded-3xl my-4 p-6 border border-boundry">
                    <h3 className="text-xl font-bold text-[#1a1a2e] mb-5">Send us a Message</h3>

                    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="text-xs font-semibold text-[#62748E] mb-1.5 block">
                                Your Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-bluez focus:ring-1 focus:ring-bluez/30 transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-[#62748E] mb-1.5 block">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="your.email@example.com"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-bluez focus:ring-1 focus:ring-bluez/30 transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-[#62748E] mb-1.5 block">
                                Subject
                            </label>
                            <input
                                type="text"
                                placeholder="How can we help?"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-bluez focus:ring-1 focus:ring-bluez/30 transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-[#62748E] mb-1.5 block">
                                Message
                            </label>
                            <textarea
                                rows={4}
                                placeholder="Tell us more about your inquiry..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-bluez focus:ring-1 focus:ring-bluez/30 transition-all resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#0F172B] text-white font-semibold py-3.5 rounded-xl text-sm hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-1"
                        >
                            <LuSend size={18} />
                            Send Message
                        </button>
                    </form>
                </section>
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

export default Contact;
