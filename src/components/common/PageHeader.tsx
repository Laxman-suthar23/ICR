'use client'
import { useRouter } from "next/navigation";
import { IoArrowBack } from "react-icons/io5";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
}

const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
    const router = useRouter();

    return (
        <header className="h-20">
            <div className="fixed bg-white top-0 left-0 right-0 z-50">
                <div className="flex flex-row items-center gap-3 mt-2 p-4">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 rounded-full transition-colors"
                    >
                        <IoArrowBack size={22} color="#1a1a2e" />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-[#1a1a2e]">{title}</h1>
                        {subtitle && (
                            <p className="text-xs text-gray-400">{subtitle}</p>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default PageHeader;
