import React, { useState } from 'react';
import { X } from 'lucide-react';
import { API } from '../types';

interface CreateAPIModalProps {
  productId: string;
  onClose: () => void;
  onAPICreated: (api: API) => void;
  userToken: string;
}

const CreateAPIModal: React.FC<CreateAPIModalProps> = ({ productId, onClose, onAPICreated, userToken }) => {
  const [name, setName] = useState('');
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>('GET');
  const [endpoint, setEndpoint] = useState('');
  const [description, setDescription] = useState('');
  const [requestBody, setRequestBody] = useState('');
  const [responseExample, setResponseExample] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newAPI: API = {
        id: Date.now().toString(),
        productId,
        name,
        method,
        endpoint,
        description,
        headers: { 'Content-Type': 'application/json' },
        parameters: {},
        requestBody: requestBody || undefined,
        responseExample,
        createdAt: new Date().toISOString(),
      };
      
      onAPICreated(newAPI);
    } catch (error) {
      console.error('Error creating API:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in">
      <div className="glass-panel max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200/50 dark:border-neutral-800/50">
          <h3 className="heading-3 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Create New API
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-all duration-200 focus-ring"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                API Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input w-full"
                placeholder="Enter API name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Method
              </label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as any)}
                className="input w-full"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Endpoint
            </label>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              className="input w-full font-mono"
              placeholder="/api/v1/endpoint"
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
              rows={2}
              className="input w-full resize-none"
              placeholder="Describe what this API does"
              required
            />
          </div>

          {(method === 'POST' || method === 'PUT') && (
            <div>
              <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Request Body Example (JSON)
              </label>
              <textarea
                value={requestBody}
                onChange={(e) => setRequestBody(e.target.value)}
                rows={4}
                className="input w-full font-mono text-sm resize-none"
                placeholder='{"key": "value"}'
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Response Example (JSON)
            </label>
            <textarea
              value={responseExample}
              onChange={(e) => setResponseExample(e.target.value)}
              rows={4}
              className="input w-full font-mono text-sm resize-none"
              placeholder='{"success": true, "data": {}}'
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
                'Create API'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAPIModal;