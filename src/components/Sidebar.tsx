import React from 'react';
import { LogOut, X, Zap, ChevronLeft, ChevronRight, Sun, Moon } from 'lucide-react';
import { User } from '../types';
import { useTheme } from '../contexts/ThemeContext';

interface SidebarItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  active?: boolean;
}

interface SidebarProps {
  items: SidebarItem[];
  user: User;
  onLogout: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  activeItem?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  items, 
  user, 
  onLogout, 
  isOpen, 
  setIsOpen, 
  isCollapsed, 
  setIsCollapsed,
  activeItem 
}) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 glass-panel shadow-xl transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isCollapsed ? 'w-20' : 'w-64'}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-neutral-200/50 dark:border-neutral-800/50">
            <div className={`flex items-center transition-all duration-300 ${isCollapsed ? 'justify-center' : ''}`}>
              <div className="h-10 w-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-glow">
                <Zap className="h-6 w-6 text-white" />
              </div>
              {!isCollapsed && (
                <span className="ml-3 text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  IDPF
                </span>
              )}
            </div>
            
            {/* Desktop controls */}
            <div className="hidden lg:flex items-center space-x-2">
              {!isCollapsed && (
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-200 focus-ring"
                  title="Toggle theme"
                >
                  {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </button>
              )}
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-200 focus-ring"
                title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </button>
            </div>

            {/* Mobile close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 lg:hidden transition-all duration-200 focus-ring"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {items.map((item) => {
              const isActive = activeItem === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  className={`w-full group ${
                    isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'
                  } ${isCollapsed ? 'justify-center px-2' : 'justify-start px-3'}`}
                  title={isCollapsed ? item.name : ''}
                >
                  <item.icon className={`h-5 w-5 ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-300'} transition-colors duration-200`} />
                  {!isCollapsed && (
                    <span className="ml-3 font-medium">{item.name}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User info and logout */}
          <div className="border-t border-neutral-200/50 dark:border-neutral-800/50 p-4">
            {!isCollapsed && (
              <div className="flex items-center mb-4 p-3 glass-card rounded-lg">
                <div className="h-10 w-10 bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-600 rounded-lg flex items-center justify-center shadow-soft">
                  <span className="text-sm font-bold text-neutral-600 dark:text-neutral-300">
                    {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </span>
                </div>
                <div className="ml-3 min-w-0 flex-1">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">{user.name}</p>
                  <p className="text-xs text-primary-600 dark:text-primary-400 capitalize font-medium">{user.role}</p>
                </div>
              </div>
            )}
            <button
              onClick={onLogout}
              className={`w-full flex items-center px-3 py-2 text-left text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-900/20 rounded-lg transition-all duration-200 font-medium group focus-ring ${
                isCollapsed ? 'justify-center' : ''
              }`}
              title={isCollapsed ? 'Sign Out' : ''}
            >
              <LogOut className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
              {!isCollapsed && <span className="ml-3">Sign Out</span>}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;