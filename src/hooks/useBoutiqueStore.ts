import { useCallback, useEffect, useState } from 'react';
import { INITIAL_ORDERS, INITIAL_PRODUCTS } from '../data/seedData';
import {
  NewOrderInput,
  NewProductInput,
  OrderRecord,
  OrderStatus,
  Product,
  StockStatus,
} from '../types/boutique';

const PRODUCTS_STORAGE_KEY = 'aurora_lagos_products_v1';
const ORDERS_STORAGE_KEY = 'aurora_lagos_orders_v1';
const ADMIN_AUTH_STORAGE_KEY = 'aurora_lagos_admin_auth_v1';

function readFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw) as T;
    return parsed;
  } catch {
    return fallback;
  }
}

function writeToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function useBoutiqueStore() {
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = readFromStorage<Product[] | null>(PRODUCTS_STORAGE_KEY, null);
    if (Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
    writeToStorage(PRODUCTS_STORAGE_KEY, INITIAL_PRODUCTS);
    return INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    const stored = readFromStorage<OrderRecord[] | null>(ORDERS_STORAGE_KEY, null);
    if (Array.isArray(stored)) {
      return stored;
    }
    writeToStorage(ORDERS_STORAGE_KEY, INITIAL_ORDERS);
    return INITIAL_ORDERS;
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return readFromStorage<boolean>(ADMIN_AUTH_STORAGE_KEY, false);
  });

  useEffect(() => {
    writeToStorage(PRODUCTS_STORAGE_KEY, products);
  }, [products]);

  useEffect(() => {
    writeToStorage(ORDERS_STORAGE_KEY, orders);
  }, [orders]);

  useEffect(() => {
    writeToStorage(ADMIN_AUTH_STORAGE_KEY, isAdminAuthenticated);
  }, [isAdminAuthenticated]);

  // Cross-tab synchronization if user opens two tabs side by side
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === PRODUCTS_STORAGE_KEY && event.newValue) {
        try {
          setProducts(JSON.parse(event.newValue) as Product[]);
        } catch {
          // ignore malformed sync
        }
      }
      if (event.key === ORDERS_STORAGE_KEY && event.newValue) {
        try {
          setOrders(JSON.parse(event.newValue) as OrderRecord[]);
        } catch {
          // ignore malformed sync
        }
      }
      if (event.key === ADMIN_AUTH_STORAGE_KEY && event.newValue) {
        try {
          setIsAdminAuthenticated(JSON.parse(event.newValue) as boolean);
        } catch {
          // ignore malformed sync
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const addProduct = useCallback((input: NewProductInput) => {
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      title: input.title.trim(),
      category: input.category,
      price: Math.max(0, Math.round(input.price)),
      stockStatus: input.stockStatus,
      imageUrl: input.imageUrl.trim(),
      description: input.description.trim(),
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  }, []);

  const updateProductPrice = useCallback((productId: string, newPrice: number) => {
    const sanitized = Math.max(0, Math.round(newPrice));
    setProducts((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, price: sanitized } : item))
    );
  }, []);

  const updateProductStock = useCallback((productId: string, stockStatus: StockStatus) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, stockStatus } : item))
    );
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const placeOrder = useCallback(
    (input: NewOrderInput): OrderRecord => {
      const safeQty = Math.max(1, Math.min(20, Math.round(input.quantity)));
      const nextNum = 1045 + orders.length;
      const newOrder: OrderRecord = {
        id: `ord-${Date.now()}`,
        orderNumber: `AUR-${nextNum}`,
        productId: input.product.id,
        productTitle: input.product.title,
        category: input.product.category,
        unitPrice: input.product.price,
        quantity: safeQty,
        totalAmount: input.product.price * safeQty,
        customerName: input.customerName.trim() || 'Amaka Okafor',
        customerPhone: input.customerPhone.trim() || '0803 412 8890',
        deliveryAddress:
          input.deliveryAddress.trim() || '14 Adeola Odeku St, Victoria Island, Lagos',
        status: 'Order Received',
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [newOrder, ...prev]);
      return newOrder;
    },
    [orders.length]
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  }, []);

  const loginAdmin = useCallback(() => {
    setIsAdminAuthenticated(true);
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
  }, []);

  const resetDemoData = useCallback(() => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
  }, []);

  return {
    products,
    orders,
    isAdminAuthenticated,
    addProduct,
    updateProductPrice,
    updateProductStock,
    deleteProduct,
    placeOrder,
    updateOrderStatus,
    loginAdmin,
    logoutAdmin,
    resetDemoData,
  };
}
