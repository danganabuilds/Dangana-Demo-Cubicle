import { OrderRecord, OrderStatus, Product, ProductCategory, StockStatus } from '../types/boutique';

export const CATEGORIES: ProductCategory[] = ['Bags', 'Shoes', 'Perfumes', 'Jewellery'];

export const STOCK_STATUSES: StockStatus[] = ['In Stock', 'Pre-Order', 'Sold Out'];

export const ORDER_STATUSES: OrderStatus[] = [
  'Order Received',
  'Confirmed',
  'Dispatched',
  'Delivered',
];

export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@auroralagos.ng',
  password: 'aurora2026',
};

export const STUDIO_IMAGE_PRESETS: Array<{ label: string; category: ProductCategory; url: string }> = [
  {
    label: 'Calfskin Tote',
    category: 'Bags',
    url: '/src/assets/images/product_leather_tote_1797521050108.jpg',
  },
  {
    label: 'Indigo Woven Clutch',
    category: 'Bags',
    url: '/src/assets/images/product_indigo_clutch_1797521051084.jpg',
  },
  {
    label: 'Olive Suede Mules',
    category: 'Shoes',
    url: '/src/assets/images/product_suede_mules_1797521050992.jpg',
  },
  {
    label: 'Cognac Penny Loafers',
    category: 'Shoes',
    url: '/src/assets/images/product_leather_loafers_1797521050524.jpg',
  },
  {
    label: 'Oud Extrait Flacon',
    category: 'Perfumes',
    url: '/src/assets/images/product_oud_perfume_1797521051901.jpg',
  },
  {
    label: '18k Hammered Cuff',
    category: 'Jewellery',
    url: '/src/assets/images/product_gold_cuff_1797521051884.jpg',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-ikoyi-tote',
    title: 'Ikoyi Structured Calfskin Tote',
    category: 'Bags',
    price: 245000,
    stockStatus: 'In Stock',
    imageUrl: '/src/assets/images/product_leather_tote_1797521050108.jpg',
    description: 'Full-grain espresso leather tote with brushed brass turn-lock hardware and detachable crossbody strap.',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'prod-adire-clutch',
    title: 'Adire Woven Indigo Clutch',
    category: 'Bags',
    price: 135000,
    stockStatus: 'In Stock',
    imageUrl: '/src/assets/images/product_indigo_clutch_1797521051084.jpg',
    description: 'Hand-braided indigo-dyed leather evening clutch finished with a solid brass clasp.',
    createdAt: '2026-12-03T11:30:00.000Z',
  },
  {
    id: 'prod-lekki-mules',
    title: 'Lekki Sculpted Suede Mules',
    category: 'Shoes',
    price: 118000,
    stockStatus: 'Pre-Order',
    imageUrl: '/src/assets/images/product_suede_mules_1797521050992.jpg',
    description: 'Architectural square-toe suede mules crafted with a cushioned calfskin footbed and 65mm block heel.',
    createdAt: '2026-12-05T14:15:00.000Z',
  },
  {
    id: 'prod-yaba-loafers',
    title: 'Yaba Burnished Penny Loafers',
    category: 'Shoes',
    price: 165000,
    stockStatus: 'In Stock',
    imageUrl: '/src/assets/images/product_leather_loafers_1797521050524.jpg',
    description: 'Hand-stitched cognac leather loafers on a Blake-welted leather sole for all-day Lagos wear.',
    createdAt: '2026-12-07T10:00:00.000Z',
  },
  {
    id: 'prod-aurora-oud',
    title: 'Aurora Oud & Ambergris Extrait',
    category: 'Perfumes',
    price: 95000,
    stockStatus: 'In Stock',
    imageUrl: '/src/assets/images/product_oud_perfume_1797521051901.jpg',
    description: 'Warm smoked oud, West African ginger, and ambergris bottled in faceted 75ml smoked glass.',
    createdAt: '2026-12-09T16:45:00.000Z',
  },
  {
    id: 'prod-eko-cuff',
    title: 'Eko Hammered 18k Gold Cuff & Hoops',
    category: 'Jewellery',
    price: 210000,
    stockStatus: 'Sold Out',
    imageUrl: '/src/assets/images/product_gold_cuff_1797521051884.jpg',
    description: 'Hand-forged 18k gold-vermeil statement cuff paired with matching textured everyday hoops.',
    createdAt: '2026-12-11T12:20:00.000Z',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ord-1044',
    orderNumber: 'AUR-1044',
    productId: 'prod-aurora-oud',
    productTitle: 'Aurora Oud & Ambergris Extrait',
    category: 'Perfumes',
    unitPrice: 95000,
    quantity: 2,
    totalAmount: 190000,
    customerName: 'Kemi Adeyemi',
    customerPhone: '0809 551 2048',
    deliveryAddress: '18 Isaac John St, Ikeja GRA, Lagos',
    status: 'Order Received',
    createdAt: '2026-12-17T06:40:00.000Z',
  },
  {
    id: 'ord-1043',
    orderNumber: 'AUR-1043',
    productId: 'prod-adire-clutch',
    productTitle: 'Adire Woven Indigo Clutch',
    category: 'Bags',
    unitPrice: 135000,
    quantity: 1,
    totalAmount: 135000,
    customerName: 'Zainab Danjuma',
    customerPhone: '0812 884 1902',
    deliveryAddress: '24 Admiralty Way, Lekki Phase 1, Lagos',
    status: 'Confirmed',
    createdAt: '2026-12-16T15:10:00.000Z',
  },
  {
    id: 'ord-1042',
    orderNumber: 'AUR-1042',
    productId: 'prod-yaba-loafers',
    productTitle: 'Yaba Burnished Penny Loafers',
    category: 'Shoes',
    unitPrice: 165000,
    quantity: 1,
    totalAmount: 165000,
    customerName: 'Tunde Bakare',
    customerPhone: '0803 719 4410',
    deliveryAddress: '12 Aminu Kano Cres, Wuse II, Abuja',
    status: 'Dispatched',
    createdAt: '2026-12-15T11:25:00.000Z',
  },
  {
    id: 'ord-1041',
    orderNumber: 'AUR-1041',
    productId: 'prod-ikoyi-tote',
    productTitle: 'Ikoyi Structured Calfskin Tote',
    category: 'Bags',
    unitPrice: 245000,
    quantity: 1,
    totalAmount: 245000,
    customerName: 'Chidinma Nwosu',
    customerPhone: '0805 302 9177',
    deliveryAddress: '7 Akin Adesola St, Victoria Island, Lagos',
    status: 'Delivered',
    createdAt: '2026-12-13T17:05:00.000Z',
  },
];
