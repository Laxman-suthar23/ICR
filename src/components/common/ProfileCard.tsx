'use client'
import { FiEdit } from "react-icons/fi";
import { GoPerson } from "react-icons/go";

interface ProfileCardProps {
    name: string;
    email: string;
    memberSince: string;
    orders: number;
    totalSpent: string;
    points: number;
    avatarUrl?: string;
    onEdit?: () => void;
}

const ProfileCard = ({
    name,
    email,
    memberSince,
    orders,
    totalSpent,
    points,
    avatarUrl,
    onEdit,
}: ProfileCardProps) => {
    return (
        <div className="mx-4 mt-4 bg-white rounded-2xl p-5 border border-boundry">
            <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-full bg-bluez flex items-center justify-center shrink-0 overflow-hidden">
                    {avatarUrl ? (
                        <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
                    ) : (
                        <GoPerson size={40} color="white" />
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-[#1a1a2e]">{name}</h2>
                            <p className="text-xs text-gray-500 mt-0.5">{email}</p>
                            <p className="text-xs text-bluez mt-1">{memberSince}</p>
                        </div>
                        <button
                            onClick={onEdit}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 text-xs text-[#1a1a2e] hover:bg-gray-50 transition-colors"
                        >
                            <FiEdit size={14} />
                            Edit
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Row */}
            <div className="flex flex-row justify-between mt-5 pt-4 border-t border-gray-100">
                <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-400 font-medium">Orders</span>
                    <span className="text-2xl font-bold text-[#1a1a2e] mt-1">{orders}</span>
                </div>
                <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-400 font-medium">Total Spent</span>
                    <span className="text-2xl font-bold text-[#1a1a2e] mt-1">{totalSpent}</span>
                </div>
                <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-400 font-medium">Points</span>
                    <span className="text-2xl font-bold text-[#1a1a2e] mt-1">{points}</span>
                </div>
            </div>
        </div>
    );
};

export default ProfileCard;
