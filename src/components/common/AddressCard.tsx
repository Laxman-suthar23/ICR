'use client'
import { FiEdit } from "react-icons/fi";

interface AddressCardProps {
    label: string;
    isDefault?: boolean;
    name: string;
    street: string;
    city: string;
    phone: string;
    onEdit?: () => void;
    onSetDefault?: () => void;
    onRemove?: () => void;
}

const AddressCard = ({
    label,
    isDefault = false,
    name,
    street,
    city,
    phone,
    onEdit,
    onSetDefault,
    onRemove,
}: AddressCardProps) => {
    return (
        <div className="bg-white rounded-2xl p-5 border border-boundry">
            {/* Label + Default Badge + Edit */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <h4 className="text-base font-bold text-[#1a1a2e]">{label}</h4>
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

            {/* Address Details */}
            <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-[#1a1a2e]">{name}</p>
                <p className="text-sm text-gray-500">{street}</p>
                <p className="text-sm text-gray-500">{city}</p>
                <p className="text-sm text-bluez mt-1">{phone}</p>
            </div>

            {/* Action Buttons */}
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

export default AddressCard;
