'use client'
import { IoChevronForward } from "react-icons/io5";

interface OrderCardProps {
    productName: string;
    status: string;
    statusColor: string;
    date: string;
    orderId: string;
    price: string;
    onClick?: () => void;
}

const OrderCard = ({
    productName,
    status,
    statusColor,
    date,
    orderId,
    price,
    onClick,
}: OrderCardProps) => {
    return (
        <button
            onClick={onClick}
            className="w-full text-left bg-white rounded-2xl p-4 border border-boundry hover:bg-gray-50 transition-colors"
        >
            <div className="flex items-start justify-between gap-3">
                <h4 className="text-sm font-semibold text-[#1a1a2e] flex-1 leading-snug">
                    {productName}
                </h4>
                <div className="flex items-center gap-1.5 shrink-0">
                    <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: statusColor }}
                    />
                    <span className="text-xs font-medium" style={{ color: statusColor }}>
                        {status}
                    </span>
                </div>
            </div>
            <p className="text-xs text-gray-400 mt-1.5">
                {date} • {orderId}
            </p>

            <div className="flex items-center justify-between mt-3">
                <span className="text-lg font-bold text-[#1a1a2e]">{price}</span>
                <IoChevronForward size={18} color="#9ca3af" />
            </div>
        </button>
    );
};

export default OrderCard;
