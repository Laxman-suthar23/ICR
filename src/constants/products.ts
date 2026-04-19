export interface Product {
    id: number;
    name: string;
    price: number;
    originalPrice: number;
    img: string;
    category: string;
    rating?: number;
    reviews?: number;
    inStock?: boolean;
    trending?: boolean;
}

export const bestSellerProducts: Product[] = [
    { id: 1, name: "Custom Name Flute", price: 2450, originalPrice: 4800, img: "", category: "Name Gifts", rating: 4.5, reviews: 128, inStock: true },
    { id: 2, name: "Personalized Photo Frame", price: 1800, originalPrice: 2200, img: "", category: "Photo Gifts", rating: 4.8, reviews: 256, inStock: true },
    { id: 3, name: "Engraved Wooden Lamp", price: 1150, originalPrice: 2700, img: "", category: "Home Decor", rating: 4.3, reviews: 89, inStock: true },
    { id: 4, name: "Custom LED Name Sign", price: 2400, originalPrice: 4100, img: "", category: "Name Gifts", rating: 4.6, reviews: 312, inStock: true },
    { id: 5, name: "Photo Crystal Cube", price: 1590, originalPrice: 2100, img: "", category: "Photo Gifts", rating: 4.2, reviews: 175, inStock: false },
];

export const moreGiftsProducts: Product[] = [
    { id: 6, name: "Lithophane Flat Potrait (8x8)", price: 1240, originalPrice: 1400, img: "", category: "Photo Gifts", rating: 4.1, reviews: 64, inStock: true },
    { id: 7, name: "Ring Lamp Light For Night", price: 1700, originalPrice: 1910, img: "", category: "Home Decor", rating: 4.4, reviews: 198, inStock: true },
    { id: 8, name: "3D Model Titanic", price: 1290, originalPrice: 1420, img: "", category: "All", rating: 4.0, reviews: 42, inStock: false },
    { id: 9, name: "Personalized Mug Set", price: 1500, originalPrice: 1800, img: "", category: "Photo Gifts", rating: 4.2, reviews: 342, inStock: true },
    { id: 10, name: "Custom Photo Calendar", price: 1450, originalPrice: 1740, img: "", category: "Photo Gifts", rating: 4.6, reviews: 198, inStock: true },
];

export const wishlistProducts: Product[] = [
    { id: 101, name: "3D Customized Moon Lamp", price: 1499, originalPrice: 1999, img: "", category: "Home Décor", rating: 4.7, reviews: 412, inStock: true, trending: true },
    { id: 102, name: "Personalized LED Name Lamp", price: 1799, originalPrice: 2499, img: "", category: "Lighting", rating: 4.9, reviews: 612, inStock: true, trending: true },
    { id: 103, name: "Custom Engraved Keychain Set", price: 899, originalPrice: 1200, img: "", category: "Gift", rating: 4.3, reviews: 189, inStock: true, trending: false },
    { id: 104, name: "Photo Crystal Heart", price: 2199, originalPrice: 2800, img: "", category: "Gift", rating: 4.6, reviews: 298, inStock: true, trending: false },
    { id: 105, name: "Wooden Photo Frame LED", price: 1599, originalPrice: 2100, img: "", category: "Home Décor", rating: 4.5, reviews: 156, inStock: true, trending: true },
    { id: 106, name: "3D Printed Miniature House", price: 2499, originalPrice: 3200, img: "", category: "Home Décor", rating: 4.2, reviews: 87, inStock: false, trending: false },
    { id: 107, name: "LED Galaxy Projector Lamp", price: 1899, originalPrice: 2600, img: "", category: "Lighting", rating: 4.8, reviews: 534, inStock: true, trending: true },
    { id: 108, name: "Personalized Acrylic Plaque", price: 1299, originalPrice: 1800, img: "", category: "Gift", rating: 4.4, reviews: 223, inStock: false, trending: false },
];

