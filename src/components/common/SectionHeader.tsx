'use client'
import Link from "next/link";

interface SectionHeaderProps {
    title: string;
    seeAllHref?: string;
    countdown?: { hours: number; minutes: number; seconds: number };
}

const SectionHeader = ({ title, seeAllHref, countdown }: SectionHeaderProps) => {
    return (
        <div className="flex flex-row justify-between items-center px-4 pt-4 pb-2">
            <div className="py-3 flex flex-row w-full justify-between items-center gap-3">
                <div>
                    <h2 className="text-xl text-gray-900">{title}</h2>
                </div>
                {countdown && (
                    <div className="flex flex-row items-center gap-1">
                        <span className="bg-[#F1F5F9] text-gray-500 text-[12px] font-bold px-1.5 py-2 rounded">
                            {String(countdown.hours).padStart(2, '0')}
                        </span>
                        <span className="text-gray-400 text-xs font-bold">:</span>
                        <span className="bg-[#F1F5F9] text-gray-500 text-[12px] font-bold px-1.5 py-2 rounded">
                            {String(countdown.minutes).padStart(2, '0')}
                        </span>
                        <span className="text-gray-400 text-xs font-bold">:</span>
                        <span className="bg-[#F1F5F9] text-gray-500 text-[12px] font-bold px-1.5 py-2 rounded">
                            {String(countdown.seconds).padStart(2, '0')}
                        </span>
                    </div>
                )}
                {seeAllHref && (
                    <Link href={seeAllHref} className="text-sm text-gray-500 font-semibold">
                        See All
                    </Link>
                )}
            </div>
        </div>
    );
};

export default SectionHeader;
