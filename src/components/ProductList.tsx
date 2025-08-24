import React from 'react';
import { Package, Eye, Play, Calendar, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface ProductListProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  assignedProducts?: string[];
  isClientView?: boolean;
  isDeveloper?: boolean;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  onSelectProduct,
  assignedProducts = [],
  isClientView = false,
  isDeveloper = false,
}) => {
  const isProductAssigned = (productId: string) => {
    return assignedProducts.includes(productId);
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="card-elevated max-w-md mx-auto p-8">
          <Package className="h-16 w-16 text-neutral-400 dark:text-neutral-500 mx-auto mb-6" />
          <h3 className="heading-4 mb-3">No products available</h3>
          <p className="body">
            {isDeveloper ? 'Create your first product to get started.' : 'No products have been assigned to you yet.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => {
        const assigned = isProductAssigned(product.id);
        const canAccess = isDeveloper || assigned;

        return (
          <div
            key={product.id}
            className={`card-interactive group ${
              !canAccess ? 'opacity-75' : ''
            } animate-in`}
            onClick={() => onSelectProduct(product)}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="h-14 w-14 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                  <Package className="h-7 w-7 text-white" />
                </div>
                {isClientView && !assigned && (
                  <span className="badge-warning inline-flex items-center">
                    <Eye className="h-3 w-3 mr-1" />
                    View Only
                  </span>
                )}
                {isClientView && assigned && (
                  <span className="badge-success inline-flex items-center">
                    <Play className="h-3 w-3 mr-1" />
                    Active
                  </span>
                )}
              </div>

              <h3 className="heading-4 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                {product.name}
              </h3>
              <p className="body mb-6 line-clamp-2 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center body-small mb-6">
                <Calendar className="h-4 w-4 mr-2 text-neutral-400" />
                <span>
                  {new Date(product.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>

            <div className="px-6 py-4 glass-card border-t border-neutral-200/50 dark:border-neutral-800/50 rounded-b-xl">
              <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-semibold transition-all duration-200 group-hover:translate-x-1 flex items-center focus-ring rounded px-2 py-1 -ml-2">
                {canAccess ? 'Explore APIs' : 'View APIs'}
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;