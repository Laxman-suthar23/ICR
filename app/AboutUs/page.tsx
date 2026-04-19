'use client'
import PageHeader from "@/src/components/common/PageHeader";
import { FiCheckCircle, FiHeart, FiStar, FiSmile } from "react-icons/fi";

const values = [
    {
        icon: FiCheckCircle,
        title: "Handcrafted Quality",
        description: "Every piece is meticulously crafted by skilled artisans with attention to detail",
    },
    {
        icon: FiHeart,
        title: "Personalization",
        description: "Create unique gifts that tell your story and celebrate special moments",
    },
    {
        icon: FiStar,
        title: "Sustainable Materials",
        description: "We source eco-friendly materials to minimize our environmental impact",
    },
    {
        icon: FiSmile,
        title: "Customer Satisfaction",
        description: "Your happiness is our priority with dedicated support and quality guarantee",
    },
];

const journeyItems = [
    { year: "2018", label: "Founded in London" },
    { year: "2019", label: "1,000+ Happy Customers" },
    { year: "2021", label: "Expanded Product Line" },
    { year: "2023", label: "Eco-Friendly Initiative" },
    { year: "2025", label: "International Shipping" },
];

const teamMembers = [
    {
        name: "Nithin Chohan",
        role: "Founder & Creative Head",
    },
    {
        name: "Laxman Suthar",
        role: "Product Designer",
    },
    {
        name: "Anil Panwar",
        role: "Operations Head",
    },
    {
        name: "Rittik Hossen",
        role: "Tech Lead",
    },
];

const stats = [
    { value: "7+", label: "Years Experience" },
    { value: "5K+", label: "Happy Customers" },
    { value: "200+", label: "Unique Products" },
    { value: "98%", label: "Satisfaction Rate" },
];

const AboutUs = () => {
    return (
        <main className="min-h-screen bg-white">
            <PageHeader title="About Us" subtitle="Our story and values" />

            <div className="p-4 pb-10">
                {/* Hero Banner */}
                <div className=" p-6 rounded-3xl overflow-hidden bg-bluez text-center text-white">
                    <h2 className="text-3xl font-extrabold leading-snug mb-3">
                        Crafting <br /> Memories, One <br /> Gift at a Time
                    </h2>
                    <p className=" leading-relaxed opacity-90">
                        Since 2018, we've been creating <br /> handcrafted, personalized gifts that <br />
                        celebrate life's special moments. <br /> Each piece tells a unique story, made <br />
                        with love and attention to detail by <br /> our skilled artisans.
                    </p>
                </div>

                {/* Our Story Section */}
                <h3 className="text-2xl font-bold text-[#1a1a2e] my-4">Our Story</h3>

                <div className="flex flex-col gap-5 text-gray-600 text-lg leading-relaxed text-justify">
                    <p>
                        ICR Custom Creations was born from a passion for creating meaningful,
                        personalized gifts that go beyond the ordinary. What started as a small
                        workshop in London has grown into a thriving community of artisans
                        dedicated to crafting unique pieces that celebrate life's precious
                        moments.
                    </p>
                    <p>
                        We believe that every gift should tell a story. Whether it's a custom
                        photo frame for a wedding, an engraved journal for a graduation, or a
                        handmade ceramic piece for a new home, our products are designed to be
                        cherished for years to come.
                    </p>
                    <p>
                        Our commitment to quality craftsmanship, sustainable materials, and
                        exceptional customer service has made us a trusted name in personalized
                        gifts. We're proud to have created memories for thousands of customers
                        worldwide.
                    </p>
                </div>

                {/* Our Values Section */}
                <h3 className="text-2xl font-bold text-[#1a1a2e] mt-8 mb-4">Our Values</h3>

                <div className="flex flex-col gap-5">
                    {values.map((value, index) => (
                        <div key={index} className="flex p-5 border border-boundry rounded-xl flex-col gap-2">
                            <div className="w-15 h-15 rounded-2xl bg-bluez flex items-center justify-center">
                                <value.icon size={22} color="#ffffff" />
                            </div>
                            <h4 className="text-lg font-bold text-[#1a1a2e]">{value.title}</h4>
                            <p className="text-gray-500 leading-relaxed">{value.description}</p>
                        </div>
                    ))}
                </div>

                {/* Our Journey Section */}
                <h3 className="text-2xl font-bold text-[#1a1a2e] mt-8 mb-4">Our Journey</h3>

                <div className="flex flex-col p-5 gap-5 relative">

                    {journeyItems.map((item, index) => (
                        <div key={index} className="flex z-10 items-center gap-4">
                            <div className="bg-bluez flex items-center justify-center text-white text-xs font-bold h-[50px] w-[50px] rounded-xl text-center">
                                {item.year}
                            </div>
                            <span className="text-lg text-[#1a1a2e] font-bold">{item.label}</span>
                        </div>
                    ))}
                    <div className="absolute h-[300px] ml-6 border border-boundry rounded-xl">
                    </div>
                </div>

                <h3 className="text-2xl font-bold text-[#1a1a2e] mt-8 mb-4">Meet Our Team</h3>

                <div className="flex flex-col gap-5">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <div className="w-full aspect-square rounded-2xl bg-[#f0f2f8] mb-3"></div>
                            <h4 className="text-lg font-bold ">{member.name}</h4>
                            <p className="text-gray-500 text-sm">{member.role}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-8 rounded-3xl bg-[#1a1a2e] p-8 grid grid-cols-2 gap-5">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <p className="text-2xl font-extrabold text-white">{stat.value}</p>
                            <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default AboutUs;
