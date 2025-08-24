import React, { useState } from 'react';
import { User, Lock, Zap, Sun, Moon, ArrowRight } from 'lucide-react';
import { User as UserType } from '../types';
import { mockLogin } from '../data/mockData';
import { useTheme } from '../contexts/ThemeContext';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'client' | 'developer'>('client');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { theme, toggleTheme } = useTheme();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await mockLogin(email, password, role) as any;
      onLogin(data.user);
    } catch (error) {
      setError((error as any).error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout-container min-h-screen flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary-400/20 to-secondary-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-secondary-400/20 to-primary-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-3 glass-card hover:scale-110 transition-all duration-200 focus-ring z-10"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? (
          <Moon className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
        ) : (
          <Sun className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
        )}
      </button>

      <div className="w-full max-w-md relative z-10">
        <div className="glass-panel p-8 animate-scale">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto h-16 w-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-6 shadow-glow">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h1 className="heading-2 mb-2 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              IDPF Platform
            </h1>
            <p className="body text-center">Integrated Development & Product Framework</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                Select Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('client')}
                  className={`flex items-center justify-center px-4 py-4 rounded-xl border-2 transition-all duration-200 font-medium ${
                    role === 'client'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 shadow-glow'
                      : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-primary-300 dark:hover:border-primary-600 hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                  }`}
                >
                  <User className="h-5 w-5 mr-2" />
                  Client
                </button>
                <button
                  type="button"
                  onClick={() => setRole('developer')}
                  className={`flex items-center justify-center px-4 py-4 rounded-xl border-2 transition-all duration-200 font-medium ${
                    role === 'developer'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 shadow-glow'
                      : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-primary-300 dark:hover:border-primary-600 hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                  }`}
                >
                  <User className="h-5 w-5 mr-2" />
                  Developer
                </button>
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-lg w-full"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-lg w-full"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 rounded-lg p-4 animate-in">
                <p className="text-error-700 dark:text-error-300 text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-4 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center group"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <Lock className="h-5 w-5 mr-2" />
                  Sign In
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 card p-6">
            <p className="caption mb-4">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="glass-card p-4 rounded-lg">
                <p className="font-semibold text-primary-600 dark:text-primary-400 mb-1">Client</p>
                <p className="body-small">client@demo.com</p>
                <p className="body-small">demo123</p>
              </div>
              <div className="glass-card p-4 rounded-lg">
                <p className="font-semibold text-primary-600 dark:text-primary-400 mb-1">Developer</p>
                <p className="body-small">dev@demo.com</p>
                <p className="body-small">demo123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;