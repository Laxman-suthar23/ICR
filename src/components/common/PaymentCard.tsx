'use client'
import { FiEdit, FiCreditCard } from "react-icons/fi";

interface PaymentCardProps {
    type: string;
    detail: string;
    expiry?: string;
    isDefault?: boolean;
    onEdit?: () => void;
    onSetDefault?: () => void;
    onRemove?: () => void;
}

const PaymentCard = ({
    type,
    detail,
    expiry,
    isDefault = false,
    onEdit,
    onSetDefault,
    onRemove,
}: PaymentCardProps) => {
    return (
        <div className="bg-white rounded-2xl p-5 border border-boundry">
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F1F5F9] flex items-center justify-center shrink-0">
                    <FiCreditCard size={22} color="#64748b" />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <h4 className="text-base font-bold text-[#1a1a2e]">{type}</h4>
                            {isDefault && (
                                <span className="text-[10px] font-bold text-bluez bg-[#EEF2FF] px-2 py-0.5 rounded-md uppercase tracking-wide">
                                    Default
                                </span>
                            )}
                        </div>
                        <button
                            onClick={onEdit}
                            className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <FiEdit size={16} color="#9ca3af" />
                        </button>
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{detail}</p>
                    {expiry && (
                        <p className="text-xs text-bluez mt-1">Expires {expiry}</p>
                    )}
                </div>
            </div>

            <div className="flex flex-row gap-3 mt-4">
                {!isDefault && (
                    <button
                        onClick={onSetDefault}
                        className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-[#1a1a2e] hover:bg-gray-50 transition-colors"
                    >
                        Set Default
                    </button>
                )}
                <button
                    onClick={onRemove}
                    className={`${isDefault ? 'w-full' : 'flex-1'} py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-[#1a1a2e] hover:bg-gray-50 transition-colors`}
                >
                    Remove
                </button>
            </div>
        </div>
    );
};

export default PaymentCard;
