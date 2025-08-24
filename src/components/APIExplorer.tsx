import React, { useState, useEffect } from 'react';
import { Code, Play, Plus, Eye, Send, Copy, Check, ChevronRight } from 'lucide-react';
import { API, APIExecutionResponse } from '../types';
import { mockAPIs, mockExecuteAPI } from '../data/mockData';
import CreateAPIModal from './CreateAPIModal';

interface APIExplorerProps {
  productId: string;
  canExecute: boolean;
  userToken: string;
  isDeveloper?: boolean;
  onAPICreated?: (api: API) => void;
}

const APIExplorer: React.FC<APIExplorerProps> = ({ 
  productId, 
  canExecute, 
  userToken, 
  isDeveloper = false,
  onAPICreated 
}) => {
  const [apis, setApis] = useState<API[]>([]);
  const [selectedAPI, setSelectedAPI] = useState<API | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCreateAPIModal, setShowCreateAPIModal] = useState(false);
  const [executionResponse, setExecutionResponse] = useState<APIExecutionResponse | null>(null);
  const [executing, setExecuting] = useState(false);
  const [headers, setHeaders] = useState<Record<string, string>>({});
  const [parameters, setParameters] = useState<Record<string, string>>({});
  const [requestBody, setRequestBody] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchAPIs();
  }, [productId]);

  useEffect(() => {
    if (selectedAPI) {
      setHeaders(selectedAPI.headers || {});
      setParameters(selectedAPI.parameters || {});
      setRequestBody(selectedAPI.requestBody || '');
    }
  }, [selectedAPI]);

  const fetchAPIs = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const productAPIs = mockAPIs.filter(api => api.productId === productId);
      setApis(productAPIs);
      if (productAPIs.length > 0 && !selectedAPI) {
        setSelectedAPI(productAPIs[0]);
      }
    } catch (error) {
      console.error('Error fetching APIs:', error);
    } finally {
      setLoading(false);
    }
  };

  const executeAPI = async () => {
    if (!selectedAPI || !canExecute) return;

    setExecuting(true);
    try {
      const data = await mockExecuteAPI(selectedAPI.id) as any;
      setExecutionResponse(data.response);
    } catch (error) {
      console.error('Error executing API:', error);
    } finally {
      setExecuting(false);
    }
  };

  const handleAPICreated = (api: API) => {
    setApis(prev => [...prev, api]);
    setSelectedAPI(api);
    setShowCreateAPIModal(false);
    if (onAPICreated) {
      onAPICreated(api);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (apis.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="card-elevated max-w-md mx-auto p-8">
          <Code className="h-16 w-16 text-neutral-400 dark:text-neutral-500 mx-auto mb-6" />
          <h3 className="heading-4 mb-3">No APIs available</h3>
          <p className="body mb-6">
            {isDeveloper ? 'Create your first API endpoint to get started.' : 'No APIs have been created for this product yet.'}
          </p>
          {isDeveloper && (
            <button
              onClick={() => setShowCreateAPIModal(true)}
              className="btn-primary flex items-center mx-auto"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add API
            </button>
          )}
        </div>

        {showCreateAPIModal && (
          <CreateAPIModal
            productId={productId}
            onClose={() => setShowCreateAPIModal(false)}
            onAPICreated={handleAPICreated}
            userToken={userToken}
          />
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* API List */}
      <div className="lg:col-span-1">
        <div className="card-elevated">
          <div className="p-6 border-b border-neutral-200/50 dark:border-neutral-800/50">
            <div className="flex items-center justify-between">
              <h3 className="heading-4">APIs</h3>
              {isDeveloper && (
                <button
                  onClick={() => setShowCreateAPIModal(true)}
                  className="p-2 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all duration-200 hover:scale-110 focus-ring"
                >
                  <Plus className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {apis.map((api) => (
              <button
                key={api.id}
                onClick={() => setSelectedAPI(api)}
                className={`w-full text-left p-4 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 border-b border-neutral-200/30 dark:border-neutral-800/30 last:border-b-0 transition-all duration-200 group ${
                  selectedAPI?.id === api.id ? 'bg-primary-50 dark:bg-primary-900/20 border-r-4 border-r-primary-500' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`method-${api.method.toLowerCase()}`}>
                    {api.method}
                  </span>
                  {!canExecute && <Eye className="h-4 w-4 text-neutral-400" />}
                </div>
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                  {api.name}
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate font-mono glass-card px-2 py-1 rounded">
                  {api.endpoint}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* API Details */}
      {selectedAPI && (
        <div className="lg:col-span-3">
          <div className="card-elevated">
            {/* Header */}
            <div className="p-6 border-b border-neutral-200/50 dark:border-neutral-800/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className={`method-${selectedAPI.method.toLowerCase()} text-sm`}>
                    {selectedAPI.method}
                  </span>
                  <h2 className="heading-3 ml-4">{selectedAPI.name}</h2>
                </div>
                {canExecute && (
                  <button
                    onClick={executeAPI}
                    disabled={executing}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    {executing ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    ) : (
                      <Send className="h-5 w-5 mr-2" />
                    )}
                    Execute
                  </button>
                )}
                {!canExecute && (
                  <div className="badge-warning inline-flex items-center">
                    <Eye className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">View-only mode</span>
                  </div>
                )}
              </div>
              <div className="glass-card rounded-lg p-4 flex items-center justify-between border border-neutral-200/50 dark:border-neutral-800/50">
                <code className="text-sm text-neutral-700 dark:text-neutral-300 font-mono font-semibold">{selectedAPI.endpoint}</code>
                <button
                  onClick={() => copyToClipboard(selectedAPI.endpoint)}
                  className="p-2 text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-white/50 dark:hover:bg-neutral-700/50 rounded-lg transition-all duration-200 focus-ring"
                >
                  {copied ? <Check className="h-4 w-4 text-success-600 dark:text-success-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Request Configuration */}
            <div className="p-6 space-y-6">
              <p className="body">{selectedAPI.description}</p>

              {/* Headers */}
              <div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-3">Headers</h3>
                <div className="space-y-3">
                  {Object.entries(headers).map(([key, value], index) => (
                    <div key={index} className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={key}
                        onChange={(e) => {
                          const newHeaders = { ...headers };
                          delete newHeaders[key];
                          newHeaders[e.target.value] = value;
                          setHeaders(newHeaders);
                        }}
                        className="input text-sm"
                        placeholder="Header name"
                        disabled={!canExecute}
                      />
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => setHeaders({ ...headers, [key]: e.target.value })}
                        className="input text-sm"
                        placeholder="Header value"
                        disabled={!canExecute}
                      />
                    </div>
                  ))}
                  {canExecute && (
                    <button
                      onClick={() => setHeaders({ ...headers, '': '' })}
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium transition-colors duration-200 focus-ring rounded px-2 py-1 -ml-2"
                    >
                      + Add Header
                    </button>
                  )}
                </div>
              </div>

              {/* Parameters */}
              <div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-3">Parameters</h3>
                <div className="space-y-3">
                  {Object.entries(parameters).map(([key, value], index) => (
                    <div key={index} className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={key}
                        onChange={(e) => {
                          const newParams = { ...parameters };
                          delete newParams[key];
                          newParams[e.target.value] = value;
                          setParameters(newParams);
                        }}
                        className="input text-sm"
                        placeholder="Parameter name"
                        disabled={!canExecute}
                      />
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => setParameters({ ...parameters, [key]: e.target.value })}
                        className="input text-sm"
                        placeholder="Parameter value"
                        disabled={!canExecute}
                      />
                    </div>
                  ))}
                  {canExecute && (
                    <button
                      onClick={() => setParameters({ ...parameters, '': '' })}
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium transition-colors duration-200 focus-ring rounded px-2 py-1 -ml-2"
                    >
                      + Add Parameter
                    </button>
                  )}
                </div>
              </div>

              {/* Request Body */}
              {(selectedAPI.method === 'POST' || selectedAPI.method === 'PUT') && (
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-3">Request Body</h3>
                  <textarea
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    className="input h-32 text-sm font-mono resize-none"
                    placeholder="Request body (JSON)"
                    disabled={!canExecute}
                  />
                </div>
              )}

              {/* Response */}
              {executionResponse && (
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-3">Response</h3>
                  <div className="card border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 glass-card border-b border-neutral-200 dark:border-neutral-800">
                      <span className={`text-sm font-bold ${
                        executionResponse.status >= 200 && executionResponse.status < 300
                          ? 'text-success-600 dark:text-success-400'
                          : 'text-error-600 dark:text-error-400'
                      }`}>
                        {executionResponse.status} {executionResponse.statusText}
                      </span>
                      <span className="body-small font-mono">
                        {new Date(executionResponse.executedAt).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="p-6 code-block">
                      <pre className="text-sm text-neutral-700 dark:text-neutral-300 font-mono whitespace-pre-wrap">
                        {JSON.stringify(executionResponse.data, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* Example Response */}
              {!executionResponse && selectedAPI.responseExample && (
                <div>
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-3">Example Response</h3>
                  <div className="code-block">
                    <pre className="text-sm text-neutral-700 dark:text-neutral-300 font-mono whitespace-pre-wrap">
                      {selectedAPI.responseExample}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showCreateAPIModal && (
        <CreateAPIModal
          productId={productId}
          onClose={() => setShowCreateAPIModal(false)}
          onAPICreated={handleAPICreated}
          userToken={userToken}
        />
      )}
    </div>
  );
};

export default APIExplorer;