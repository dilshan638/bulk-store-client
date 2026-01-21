const categories = [
  'Jewelry', 'Eyewear', 'Watches', 'Bags', 'Belts', 'Hats', 
  'Scarves', 'Wallets', 'Keychains', 'Hair Accessories', 
  'Phone Cases', 'Sunglasses', 'Rings', 'Necklaces', 'Earrings',
  'Bracelets', 'Pendants', 'Chains', 'Brooches', 'Cufflinks',
  'Electronics', 'Audio', 'Speakers'
];

// Helper function to generate multiple images for a product
const generateProductImages = (baseImageUrl: string, count: number): string[] => {
  const images = [baseImageUrl]; // First image is always the base
  // Generate additional images with different seeds for variety
  for (let i = 1; i < count; i++) {
    const seed = Math.floor(Math.random() * 10000);
    // Use the same base URL but with different parameters for variation
    images.push(`${baseImageUrl}&sig=${seed + i}`);
  }
  return images;
};

// Featured/Sample Products - These will appear first
const featuredProducts = [
  {
    id: 1001,
    name: 'K12 Bluetooth Speaker with Two Mic',
    category: 'Electronics',
    images: generateProductImages('https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop&q=80', 5),
    variants: ['Light Blue', 'Light Pink']
  },
  {
    id: 1002,
    name: 'K12 Bluetooth Speaker with Two Mic - Light Blue',
    category: 'Electronics',
    images: generateProductImages('https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop&q=80', 6),
    variants: ['Light Blue']
  },
  {
    id: 1003,
    name: 'K12 Bluetooth Speaker with Two Mic - Light Pink',
    category: 'Electronics',
    images: generateProductImages('https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop&q=80', 7),
    variants: ['Light Pink']
  }
];

const productNames = [
  'Classic Gold Chain', 'Silver Pendant Necklace', 'Diamond Ring', 'Pearl Earrings',
  'Leather Watch', 'Stainless Steel Watch', 'Designer Sunglasses', 'Aviator Sunglasses',
  'Leather Handbag', 'Canvas Backpack', 'Leather Wallet', 'Belt Buckle',
  'Baseball Cap', 'Beanie Hat', 'Silk Scarf', 'Cotton Scarf',
  'Keychain Set', 'Hair Clip', 'Hair Band', 'Phone Case',
  'Bracelet Set', 'Anklet', 'Toe Ring', 'Nose Ring',
  'Charm Bracelet', 'Bangle Set', 'Cuff Bracelet', 'Tennis Bracelet',
  'Choker Necklace', 'Lariat Necklace', 'Y-Necklace', 'Layered Necklace',
  'Stud Earrings', 'Hoop Earrings', 'Drop Earrings', 'Chandelier Earrings',
  'Signet Ring', 'Cocktail Ring', 'Stack Ring', 'Promise Ring',
  'Tie Clip', 'Cufflinks Set', 'Money Clip', 'Card Holder',
  'Crossbody Bag', 'Tote Bag', 'Clutch Bag', 'Evening Bag',
  'Sunglasses Case', 'Watch Box', 'Jewelry Box', 'Travel Case',
  'Hair Pin', 'Hair Comb', 'Headband', 'Hair Tie',
  'Ankle Bracelet', 'Body Chain', 'Waist Chain', 'Arm Band',
  'Neck Chain', 'Dog Tag', 'Medallion', 'Locket',
  'Brooch Pin', 'Corsage', 'Boutonniere', 'Lapel Pin',
  'Wallet Chain', 'Belt Chain', 'Bag Charm', 'Key Ring',
  'Phone Grip', 'Pop Socket', 'Phone Stand', 'Car Mount',
  'Laptop Sleeve', 'Tablet Case', 'Earbud Case', 'Cable Organizer',
  'Travel Pouch', 'Cosmetic Bag', 'Toiletry Bag', 'Makeup Bag',
  'Coin Purse', 'Card Wallet', 'Passport Holder', 'ID Holder',
  'Wristband', 'Sweatband', 'Armband', 'Leg Band',
  'Hair Extension', 'Hair Weave', 'Hair Wrap', 'Hair Scrunchie',
  'Fashion Mask', 'Face Mask Chain', 'Mask Holder', 'Mask Lanyard',
  'Glasses Chain', 'Reading Glasses', 'Blue Light Glasses', 'Fashion Glasses',
  'Watch Band', 'Watch Strap', 'Watch Link', 'Watch Tool',
  'Jewelry Cleaner', 'Polishing Cloth', 'Storage Box', 'Display Stand',
  'Ring Sizer', 'Necklace Extender', 'Earring Back', 'Bracelet Sizer',
  'Bag Organizer', 'Purse Insert', 'Bag Strap', 'Bag Handle',
  'Shoe Clips', 'Shoe Charm', 'Shoe Lace', 'Shoe Decoration',
  'Hat Pin', 'Hat Band', 'Hat Clip', 'Hat Decoration',
  'Scarf Ring', 'Scarf Clip', 'Scarf Pin', 'Scarf Holder',
  'Belt Extender', 'Belt Loop', 'Belt Keeper', 'Belt Buckle Set',
  'Wallet Insert', 'Wallet Strap', 'Wallet Chain', 'Wallet Clip',
  'Key Organizer', 'Key Finder', 'Key Cover', 'Key Fob',
  'Phone Ring', 'Phone Strap', 'Phone Lanyard', 'Phone Charm',
  'Laptop Sticker', 'Laptop Skin', 'Laptop Bag', 'Laptop Stand',
  'Tablet Stand', 'Tablet Keyboard', 'Tablet Case', 'Tablet Sleeve',
  'Earbud Case', 'Earbud Hook', 'Earbud Tip', 'Earbud Cover',
  'Cable Tie', 'Cable Clip', 'Cable Sleeve', 'Cable Organizer',
  'Travel Tag', 'Luggage Tag', 'Bag Tag', 'Name Tag',
  'Gift Box', 'Gift Bag', 'Gift Wrap', 'Gift Tag',
  'Display Case', 'Showcase', 'Display Stand', 'Mannequin',
  'Jewelry Tray', 'Ring Tray', 'Necklace Stand', 'Earring Stand',
  'Watch Display', 'Watch Winder', 'Watch Case', 'Watch Box Set',
  'Sunglasses Display', 'Glasses Case', 'Glasses Chain', 'Glasses Cleaner',
  'Bag Display', 'Handbag Stand', 'Bag Hanger', 'Bag Organizer',
  'Hat Display', 'Hat Stand', 'Hat Rack', 'Hat Box',
  'Scarf Display', 'Scarf Hanger', 'Scarf Organizer', 'Scarf Box',
  'Belt Display', 'Belt Hanger', 'Belt Organizer', 'Belt Rack',
  'Wallet Display', 'Wallet Stand', 'Wallet Organizer', 'Wallet Case',
  'Key Display', 'Key Rack', 'Key Organizer', 'Key Box',
  'Phone Display', 'Phone Stand', 'Phone Case', 'Phone Mount',
  'Accessory Set', 'Jewelry Set', 'Watch Set', 'Bag Set',
  'Gift Set', 'Collection Set', 'Limited Edition', 'Special Edition'
];

const getRandomItem = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

// Generate product images using Unsplash with appropriate categories
const getProductImageUrl = (category: string, id: number): string => {
  const seed = id % 1000;
  const categoryKeywords: Record<string, string> = {
    'Jewelry': 'jewelry+necklace+ring',
    'Eyewear': 'sunglasses+glasses',
    'Watches': 'watch+timepiece',
    'Bags': 'handbag+purse',
    'Belts': 'belt+accessory',
    'Hats': 'hat+cap',
    'Scarves': 'scarf+shawl',
    'Wallets': 'wallet+leather',
    'Keychains': 'keychain+keys',
    'Hair Accessories': 'hair+accessory',
    'Phone Cases': 'phone+case',
    'Sunglasses': 'sunglasses+eyewear',
    'Rings': 'ring+jewelry',
    'Necklaces': 'necklace+jewelry',
    'Earrings': 'earrings+jewelry',
    'Bracelets': 'bracelet+jewelry',
    'Pendants': 'pendant+jewelry',
    'Chains': 'chain+jewelry',
    'Brooches': 'brooch+pin',
    'Cufflinks': 'cufflinks+accessory',
    'Electronics': 'electronics+gadget',
    'Audio': 'speaker+audio',
    'Speakers': 'bluetooth+speaker'
  };
  
  const keyword = categoryKeywords[category] || 'accessory+product';
  // Using Unsplash Source API for better product images
  return `https://source.unsplash.com/400x400/?${keyword}&sig=${seed}`;
};

export const generateProducts = (categoryFilter?: string, limit?: number) => {
  const products = [];
  const normalizedFilter = categoryFilter === 'All Products' ? '' : categoryFilter;
  
  // Add featured products first (if no category filter or matches category)
  featuredProducts.forEach(product => {
    if (!normalizedFilter || normalizedFilter === '' || product.category === normalizedFilter) {
      products.push({
        id: product.id,
        name: product.name,
        category: product.category,
        images: product.images
      });
    }
  });
  
  // Generate remaining products
  const totalProducts = limit || 200;
  const startId = products.length + 1;
  let generatedCount = 0;
  
  for (let i = startId; i <= totalProducts + featuredProducts.length; i++) {
    if (generatedCount >= (totalProducts - featuredProducts.length)) break;
    
    const category = normalizedFilter || getRandomItem(categories);
    
    // Skip if category filter is set and doesn't match
    if (normalizedFilter && normalizedFilter !== '' && category !== normalizedFilter) {
      continue;
    }
    
    const name = getRandomItem(productNames);
    
    // Generate multiple images (1-8 images per product)
    const imageCount = Math.floor(Math.random() * 8) + 1; // Random between 1-8
    const baseImageUrl = getProductImageUrl(category, i);
    const images = generateProductImages(baseImageUrl, imageCount);
    
    products.push({
      id: i,
      name: `${name} ${i}`,
      category,
      images
    });
    
    generatedCount++;
  }
  
  return products;
};

