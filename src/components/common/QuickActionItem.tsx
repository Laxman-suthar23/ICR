'use client'
import { IoChevronForward } from "react-icons/io5";
import { IconType } from "react-icons";
import Link from "next/link";

interface QuickActionItemProps {
    icon: IconType;
    label: string;
    onClick?: () => void;
    href?: string;
}

const QuickActionItem = ({ icon: Icon, label, onClick, href }: QuickActionItemProps) => {
    const content = (
        <div className="flex items-center justify-between bg-white rounded-2xl px-5 py-4 border border-boundry hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
                <Icon size={22} color="#4F39F6" />
                <span className="text-sm font-medium text-[#1a1a2e]">{label}</span>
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

export default QuickActionItem;
