import React, { useState } from 'react';
import { Users, Plus, Settings, User, Calendar, Package } from 'lucide-react';
import { Client, Product } from '../types';
import CreateClientModal from './CreateClientModal';

interface ClientManagementProps {
  clients: Client[];
  products: Product[];
  onClientsUpdate: () => void;
  userToken: string;
}

const ClientManagement: React.FC<ClientManagementProps> = ({
  clients,
  products,
  onClientsUpdate,
  userToken,
}) => {
  const [showCreateClientModal, setShowCreateClientModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showProductMapping, setShowProductMapping] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const handleClientCreated = (client: Client) => {
    onClientsUpdate();
    setShowCreateClientModal(false);
  };

  const handleManageProducts = (client: Client) => {
    setSelectedClient(client);
    setSelectedProducts(client.assignedProducts);
    setShowProductMapping(true);
  };

  const handleSaveProductMapping = async () => {
    if (!selectedClient) return;

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const clientIndex = clients.findIndex(c => c.id === selectedClient.id);
      if (clientIndex !== -1) {
        clients[clientIndex].assignedProducts = selectedProducts;
      }

      onClientsUpdate();
      setShowProductMapping(false);
      setSelectedClient(null);
    } catch (error) {
      console.error('Error updating product mapping:', error);
    }
  };

  const toggleProductSelection = (productId: string) => {
    setSelectedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  if (clients.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="card-elevated max-w-md mx-auto p-8">
          <Users className="h-16 w-16 text-neutral-400 dark:text-neutral-500 mx-auto mb-6" />
          <h3 className="heading-4 mb-3">No clients yet</h3>
          <p className="body mb-6">Create your first client to get started.</p>
          <button
            onClick={() => setShowCreateClientModal(true)}
            className="btn-primary flex items-center mx-auto"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Client
          </button>
        </div>

        {showCreateClientModal && (
          <CreateClientModal
            onClose={() => setShowCreateClientModal(false)}
            onClientCreated={handleClientCreated}
            userToken={userToken}
          />
        )}
      </div>
    );
  }

  return (
    <div className="animate-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="heading-2">Clients</h2>
        <button
          onClick={() => setShowCreateClientModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client) => (
          <div key={client.id} className="card-interactive group">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="h-14 w-14 bg-gradient-to-br from-secondary-500 to-primary-500 rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                  <User className="h-7 w-7 text-white" />
                </div>
                <button
                  onClick={() => handleManageProducts(client)}
                  className="p-2 text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-all duration-200 focus-ring"
                >
                  <Settings className="h-5 w-5" />
                </button>
              </div>

              <h3 className="heading-4 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                {client.name}
              </h3>
              <p className="body mb-6">{client.email}</p>

              <div className="flex items-center justify-between body-small mb-6">
                <div className="badge-info inline-flex items-center">
                  <Package className="h-4 w-4 mr-2" />
                  <span className="font-medium">
                    {client.assignedProducts.length} products
                  </span>
                </div>
                <div className="flex items-center text-neutral-500 dark:text-neutral-400">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="font-medium">
                    {new Date(client.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleManageProducts(client)}
                className="btn-secondary w-full text-sm"
              >
                Manage Products
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Product Mapping Modal */}
      {showProductMapping && selectedClient && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in">
          <div className="glass-panel max-w-md w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-neutral-200/50 dark:border-neutral-800/50">
              <h3 className="heading-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-2">
                Manage Product Access
              </h3>
              <p className="body-small font-medium">{selectedClient.name}</p>
            </div>

            <div className="p-6 max-h-64 overflow-y-auto">
              {products.length === 0 ? (
                <p className="body text-center py-8">No products available</p>
              ) : (
                <div className="space-y-3">
                  {products.map((product) => (
                    <label
                      key={product.id}
                      className="flex items-center p-4 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800/50 cursor-pointer transition-all duration-200 border border-neutral-200/50 dark:border-neutral-800/50 hover:border-primary-300 dark:hover:border-primary-600"
                    >
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={() => toggleProductSelection(product.id)}
                        className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-neutral-300 dark:border-neutral-600 rounded transition-all duration-200"
                      />
                      <div className="ml-4">
                        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{product.name}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{product.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-neutral-200/50 dark:border-neutral-800/50 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowProductMapping(false);
                  setSelectedClient(null);
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProductMapping}
                className="btn-primary"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {showCreateClientModal && (
        <CreateClientModal
          onClose={() => setShowCreateClientModal(false)}
          onClientCreated={handleClientCreated}
          userToken={userToken}
        />
      )}
    </div>
  );
};

export default ClientManagement;