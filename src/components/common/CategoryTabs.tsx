'use client'

interface CategoryTabsProps {
    categories: { id: number; name: string; href?: string }[];
    activeCategory: string;
    onCategoryChange: (name: string) => void;
    variant?: 'bordered' | 'plain';
}

const CategoryTabs = ({ categories, activeCategory, onCategoryChange, variant = 'bordered' }: CategoryTabsProps) => {
    const inactiveClass = variant === 'bordered'
        ? "bg-white text-gray-500 border border-gray-300"
        : "bg-white text-gray-500";
    const borderRadius = variant === 'bordered'
        ? "rounded"
        : "rounded-xl";

    return (
        <div className="flex flex-row gap-2 m-4 py-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            {categories.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => onCategoryChange(cat.name)}
                    className={`px-4 py-2 ${borderRadius} text-sm font-semibold whitespace-nowrap transition-all duration-200 ${activeCategory === cat.name
                        ? "bg-bluez text-white"
                        : inactiveClass
                        }`}
                >
                    {cat.name}
                </button>
            ))}
        </div>
    );
};

export default CategoryTabs;
