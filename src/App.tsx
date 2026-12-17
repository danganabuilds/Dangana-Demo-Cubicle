import { useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { ProductCatalogue } from './components/ProductCatalogue';
import { TopBar } from './components/TopBar';
import { useBoutiqueStore } from './hooks/useBoutiqueStore';
import { AppView } from './types/boutique';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('catalogue');
  const {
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
  } = useBoutiqueStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#111827]">
      <TopBar activeView={activeView} onSelectView={setActiveView} />

      <div className="flex-1">
        {activeView === 'catalogue' ? (
          <ProductCatalogue
            products={products}
            orders={orders}
            onPlaceOrder={placeOrder}
            onGoToAdmin={() => setActiveView('admin')}
          />
        ) : isAdminAuthenticated ? (
          <AdminDashboard
            products={products}
            orders={orders}
            onAddProduct={addProduct}
            onUpdatePrice={updateProductPrice}
            onUpdateStock={updateProductStock}
            onDeleteProduct={deleteProduct}
            onUpdateOrderStatus={updateOrderStatus}
            onLogout={logoutAdmin}
            onResetDemo={resetDemoData}
          />
        ) : (
          <AdminLogin onLoginSuccess={loginAdmin} />
        )}
      </div>

      <footer className="border-t border-stone-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-stone-500">
          <span>Aurora Lagos · 14 Akin Adesola St, Victoria Island, Lagos</span>
          <span>All prices in Nigerian Naira (₦) · Shared local demo storage</span>
        </div>
      </footer>
    </div>
  );
}
