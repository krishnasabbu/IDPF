import React, { useState, useEffect } from 'react';
import { Package, Users, Menu, Plus } from 'lucide-react';
import { User, Product, Client } from '../types';
import { mockProducts, mockClients } from '../data/mockData';
import ProductList from './ProductList';
import APIExplorer from './APIExplorer';
import ClientManagement from './ClientManagement';
import Sidebar from './Sidebar';
import CreateProductModal from './CreateProductModal';

interface DeveloperDashboardProps {
  user: User;
  onLogout: () => void;
}

const DeveloperDashboard: React.FC<DeveloperDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'clients'>('products');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showCreateProductModal, setShowCreateProductModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    fetchClients();
  }, []);

  const fetchProducts = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setProducts([...mockProducts]);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setClients([...mockClients]);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const handleProductCreated = (product: Product) => {
    setProducts(prev => [...prev, product]);
    setShowCreateProductModal(false);
  };

  const sidebarItems = [
    {
      id: 'products',
      name: 'Products',
      icon: Package,
      action: () => {
        setActiveTab('products');
        setSelectedProduct(null);
      },
      active: activeTab === 'products' && !selectedProduct,
    },
    {
      id: 'clients',
      name: 'Clients',
      icon: Users,
      action: () => {
        setActiveTab('clients');
        setSelectedProduct(null);
      },
      active: activeTab === 'clients',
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

  const renderContent = () => {
    if (selectedProduct) {
      return (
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
              <p className="body-large">{selectedProduct.description}</p>
            </div>
          </div>
          <APIExplorer
            productId={selectedProduct.id}
            canExecute={true}
            userToken={user.token}
            isDeveloper={true}
            onAPICreated={(api) => {
              // Handle API creation if needed
            }}
          />
        </div>
      );
    }

    if (activeTab === 'products') {
      return (
        <div className="animate-in">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="heading-1 mb-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Products
              </h1>
              <p className="body-large">Manage your API products and their endpoints</p>
            </div>
            <button
              onClick={() => setShowCreateProductModal(true)}
              className="btn-primary flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Product
            </button>
          </div>
          <ProductList
            products={products}
            onSelectProduct={setSelectedProduct}
            isDeveloper={true}
          />
        </div>
      );
    }

    return (
      <div className="animate-in">
        <div className="mb-8">
          <h1 className="heading-1 mb-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Client Management
          </h1>
          <p className="body-large">Manage clients and their product access</p>
        </div>
        <ClientManagement
          clients={clients}
          products={products}
          onClientsUpdate={fetchClients}
          userToken={user.token}
        />
      </div>
    );
  };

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
        activeItem={selectedProduct ? 'api-explorer' : activeTab}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <header className="glass-panel shadow-medium border-b border-neutral-200/50 dark:border-neutral-800/50 lg:hidden">
          <div className="container-fluid">
            <div className="flex justify-between items-center py-4">
              <h1 className="heading-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Developer Dashboard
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
            {renderContent()}
          </div>
        </main>
      </div>

      {showCreateProductModal && (
        <CreateProductModal
          onClose={() => setShowCreateProductModal(false)}
          onProductCreated={handleProductCreated}
          userToken={user.token}
        />
      )}
    </div>
  );
};

export default DeveloperDashboard;