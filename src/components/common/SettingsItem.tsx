'use client'
import { IoChevronForward } from "react-icons/io5";
import { IconType } from "react-icons";
import Link from "next/link";

interface SettingsItemProps {
    icon: IconType;
    title: string;
    subtitle: string;
    onClick?: () => void;
    href?: string;
}

const SettingsItem = ({ icon: Icon, title, subtitle, onClick, href }: SettingsItemProps) => {
    const content = (
        <div className="flex items-center justify-between bg-white px-5 py-4 cursor-pointer">
            <div className="flex items-center gap-4">
                <Icon size={22} color="#90A1B9"/>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold text-[#1a1a2e]">{title}</span>
                    <span className="text-xs text-gray-400 mt-0.5">{subtitle}</span>
                </div>
            </div>
            <IoChevronForward size={18} color="#9ca3af" />
        </div>
    );

    if (href) {
        return <Link href={href}>{content}</Link>;
    }

    return (
        <button onClick={onClick} className="w-full text-left">
            {content}
        </button>
    );
};

export default SettingsItem;
