// Fashion/Clothing Product Catalog for LeadFlow Demo
export const PRODUCT_CATEGORIES = {
  WOMEN: 'women',
  MEN: 'men',
  ACCESSORIES: 'accessories',
  SHOES: 'shoes'
};

export const PRODUCTS = [
  // Women's Clothing
  {
    id: 'wom-dress-001',
    name: 'Elegant Summer Dress',
    category: PRODUCT_CATEGORIES.WOMEN,
    price: 89.99,
    originalPrice: 129.99,
    description: 'Lightweight floral dress perfect for summer occasions. Made from premium cotton blend.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop&crop=center',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Floral Pink', 'Navy Blue', 'Black'],
    inStock: true,
    stockCount: 15,
    tags: ['summer', 'dress', 'floral', 'casual'],
    rating: 4.8,
    reviews: 127
  },
  {
    id: 'wom-top-002',
    name: 'Classic White Blouse',
    category: PRODUCT_CATEGORIES.WOMEN,
    price: 45.99,
    originalPrice: 65.99,
    description: 'Professional white blouse with subtle details. Perfect for office or casual wear.',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop&crop=center',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Ivory', 'Light Blue'],
    inStock: true,
    stockCount: 23,
    tags: ['professional', 'blouse', 'office', 'classic'],
    rating: 4.6,
    reviews: 89
  },
  {
    id: 'wom-jeans-003',
    name: 'High-Waist Skinny Jeans',
    category: PRODUCT_CATEGORIES.WOMEN,
    price: 69.99,
    originalPrice: 89.99,
    description: 'Comfortable high-waist skinny jeans with stretch fabric. Perfect fit guaranteed.',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=300&fit=crop&crop=center',
    sizes: ['24', '26', '28', '30', '32'],
    colors: ['Dark Blue', 'Light Blue', 'Black'],
    inStock: true,
    stockCount: 18,
    tags: ['jeans', 'skinny', 'high-waist', 'stretch'],
    rating: 4.7,
    reviews: 156
  },

  // Men's Clothing
  {
    id: 'men-shirt-001',
    name: 'Premium Cotton Shirt',
    category: PRODUCT_CATEGORIES.MEN,
    price: 55.99,
    originalPrice: 75.99,
    description: 'High-quality cotton shirt with modern fit. Available in multiple colors.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=center',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Navy', 'Light Blue', 'Gray'],
    inStock: true,
    stockCount: 31,
    tags: ['shirt', 'cotton', 'casual', 'premium'],
    rating: 4.5,
    reviews: 98
  },
  {
    id: 'men-pants-002',
    name: 'Slim Fit Chinos',
    category: PRODUCT_CATEGORIES.MEN,
    price: 79.99,
    originalPrice: 99.99,
    description: 'Versatile slim-fit chinos perfect for both casual and smart-casual occasions.',
    image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=300&h=300&fit=crop&crop=center',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Khaki', 'Navy', 'Charcoal', 'Olive'],
    inStock: true,
    stockCount: 22,
    tags: ['chinos', 'slim-fit', 'versatile', 'comfortable'],
    rating: 4.6,
    reviews: 73
  },
  {
    id: 'men-jacket-003',
    name: 'Classic Denim Jacket',
    category: PRODUCT_CATEGORIES.MEN,
    price: 95.99,
    originalPrice: 125.99,
    description: 'Timeless denim jacket with vintage wash. Perfect layering piece.',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784f?w=300&h=300&fit=crop&crop=center',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Classic Blue', 'Dark Wash', 'Black'],
    inStock: true,
    stockCount: 12,
    tags: ['jacket', 'denim', 'vintage', 'layering'],
    rating: 4.8,
    reviews: 134
  },

  // Accessories
  {
    id: 'acc-bag-001',
    name: 'Leather Crossbody Bag',
    category: PRODUCT_CATEGORIES.ACCESSORIES,
    price: 125.99,
    originalPrice: 159.99,
    description: 'Genuine leather crossbody bag with multiple compartments. Perfect for daily use.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center',
    sizes: ['One Size'],
    colors: ['Brown', 'Black', 'Tan'],
    inStock: true,
    stockCount: 8,
    tags: ['bag', 'leather', 'crossbody', 'daily'],
    rating: 4.9,
    reviews: 67
  },
  {
    id: 'acc-scarf-002',
    name: 'Silk Scarf Collection',
    category: PRODUCT_CATEGORIES.ACCESSORIES,
    price: 35.99,
    originalPrice: 49.99,
    description: 'Luxurious silk scarf with beautiful patterns. Adds elegance to any outfit.',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=300&h=300&fit=crop&crop=center',
    sizes: ['One Size'],
    colors: ['Floral', 'Geometric', 'Abstract'],
    inStock: true,
    stockCount: 25,
    tags: ['scarf', 'silk', 'elegant', 'pattern'],
    rating: 4.7,
    reviews: 45
  },

  // Shoes
  {
    id: 'shoes-sneakers-001',
    name: 'Comfort Running Sneakers',
    category: PRODUCT_CATEGORIES.SHOES,
    price: 89.99,
    originalPrice: 119.99,
    description: 'Lightweight running sneakers with superior comfort and style.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop&crop=center',
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: ['White', 'Black', 'Gray', 'Navy'],
    inStock: true,
    stockCount: 19,
    tags: ['sneakers', 'running', 'comfort', 'lightweight'],
    rating: 4.6,
    reviews: 89
  },
  {
    id: 'shoes-heels-002',
    name: 'Classic Black Heels',
    category: PRODUCT_CATEGORIES.SHOES,
    price: 75.99,
    originalPrice: 99.99,
    description: 'Elegant black heels perfect for formal occasions. Comfortable for all-day wear.',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=300&fit=crop&crop=center',
    sizes: ['5', '6', '7', '8', '9', '10'],
    colors: ['Black', 'Nude', 'Red'],
    inStock: true,
    stockCount: 14,
    tags: ['heels', 'formal', 'elegant', 'comfortable'],
    rating: 4.8,
    reviews: 112
  }
];

export const getProductsByCategory = (category) => {
  return PRODUCTS.filter(product => product.category === category);
};

export const getProductById = (id) => {
  return PRODUCTS.find(product => product.id === id);
};

export const searchProducts = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return PRODUCTS.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const getFeaturedProducts = () => {
  return PRODUCTS.filter(product => product.stockCount > 0)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
};

export const getProductsOnSale = () => {
  return PRODUCTS.filter(product => product.originalPrice > product.price);
};
