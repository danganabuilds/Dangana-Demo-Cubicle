export type ProductCategory = 'Bags' | 'Shoes' | 'Perfumes' | 'Jewellery';

export type CategoryFilter = 'All' | ProductCategory;

export type StockStatus = 'In Stock' | 'Pre-Order' | 'Sold Out';

export type OrderStatus = 'Order Received' | 'Confirmed' | 'Dispatched' | 'Delivered';

export type AppView = 'catalogue' | 'admin';

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  price: number;
  stockStatus: StockStatus;
  imageUrl: string;
  description: string;
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  productId: string;
  productTitle: string;
  category: ProductCategory;
  unitPrice: number;
  quantity: number;
  totalAmount: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  status: OrderStatus;
  createdAt: string;
}

export interface NewProductInput {
  title: string;
  category: ProductCategory;
  price: number;
  stockStatus: StockStatus;
  imageUrl: string;
  description: string;
}

export interface NewOrderInput {
  product: Product;
  quantity: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
}
