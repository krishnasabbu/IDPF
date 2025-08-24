import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Product } from '../types';

interface CreateProductModalProps {
  onClose: () => void;
  onProductCreated: (product: Product) => void;
  userToken: string;
}

const CreateProductModal: React.FC<CreateProductModalProps> = ({ onClose, onProductCreated, userToken }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newProduct: Product = {
        id: Date.now().toString(),
        name,
        description,
        createdAt: new Date().toISOString(),
        createdBy: 'current-user',
      };
      
      onProductCreated(newProduct);
    } catch (error) {
      console.error('Error creating product:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in">
      <div className="glass-panel max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200/50 dark:border-neutral-800/50">
          <h3 className="heading-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Create New Product
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-all duration-200 focus-ring"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Product Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input w-full"
              placeholder="Enter product name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="input w-full resize-none"
              placeholder="Enter product description"
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating...
                </div>
              ) : (
                'Create Product'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProductModal;