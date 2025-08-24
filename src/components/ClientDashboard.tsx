import React, { useState, useEffect } from 'react';
import { Package, Menu, Eye } from 'lucide-react';
import { User, Product } from '../types';
import { mockProducts, mockClients } from '../data/mockData';
import ProductList from './ProductList';
import APIExplorer from './APIExplorer';
import Sidebar from './Sidebar';

interface ClientDashboardProps {
  user: User;
  onLogout: () => void;
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ user, onLogout }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [assignedProducts, setAssignedProducts] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setProducts(mockProducts);
      
      const client = mockClients.find(c => c.email === user.email);
      setAssignedProducts(client ? client.assignedProducts : []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const isProductAssigned = (productId: string) => {
    return assignedProducts.includes(productId);
  };

  const sidebarItems = [
    {
      id: 'products',
      name: 'Products',
      icon: Package,
      action: () => setSelectedProduct(null),
      active: !selectedProduct,
    },
  ];

  if (loading) {
    return (
      <div className="layout-container min-h-screen flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-neutral-200 dark:border-neutral-700"></div>
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary-600 absolute top-0 left-0"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="layout-container flex h-screen overflow-hidden">
      <Sidebar
        items={sidebarItems}
        user={user}
        onLogout={onLogout}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={setSidebarCollapsed}
        activeItem={selectedProduct ? 'api-explorer' : 'products'}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <header className="glass-panel shadow-medium border-b border-neutral-200/50 dark:border-neutral-800/50 lg:hidden">
          <div className="container-fluid">
            <div className="flex justify-between items-center py-4">
              <h1 className="heading-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                {selectedProduct ? selectedProduct.name : 'Client Dashboard'}
              </h1>
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-200 focus-ring"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container-fluid container-content py-8">
            {!selectedProduct ? (
              <div className="animate-in">
                <div className="mb-8">
                  <h1 className="heading-1 mb-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                    Welcome, {user.name}
                  </h1>
                  <p className="body-large">Access your assigned products and explore APIs</p>
                </div>
                <ProductList
                  products={products}
                  onSelectProduct={setSelectedProduct}
                  assignedProducts={assignedProducts}
                  isClientView={true}
                />
              </div>
            ) : (
              <div className="animate-in">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-3 flex items-center font-medium transition-colors duration-200 focus-ring rounded-lg px-2 py-1 -ml-2"
                    >
                      ← Back to Products
                    </button>
                    <h1 className="heading-2 mb-2 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                      {selectedProduct.name}
                    </h1>
                    <p className="body-large mb-4">{selectedProduct.description}</p>
                    {!isProductAssigned(selectedProduct.id) && (
                      <div className="badge-warning inline-flex items-center">
                        <Eye className="h-4 w-4 mr-2" />
                        <span className="text-sm font-medium">View-only mode</span>
                      </div>
                    )}
                  </div>
                </div>
                <APIExplorer
                  productId={selectedProduct.id}
                  canExecute={isProductAssigned(selectedProduct.id)}
                  userToken={user.token}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ClientDashboard;