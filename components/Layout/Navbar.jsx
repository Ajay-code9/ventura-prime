import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Lock, User } from 'lucide-react';
import { NAVIGATION, APP_NAME } from '../../constants';
import Button from '../UI/Button';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-900 flex items-center justify-center text-brand-gold font-bold font-serif text-xl rounded-sm">V</div>
              <span className="font-serif font-bold text-xl tracking-tight text-brand-900">{APP_NAME}</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {NAVIGATION.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'text-brand-gold font-semibold'
                    : 'text-gray-600 hover:text-brand-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Actions */}
          <div className="hidden lg:flex items-center space-x-4">
             {isAuthenticated ? (
               <div className="flex items-center gap-3">
                 <Link to="/client/dashboard" className="text-sm font-medium text-brand-900 hover:underline flex items-center gap-2">
                   <User size={16}/> {user?.firstName}
                 </Link>
                 <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
               </div>
             ) : (
               <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <Lock size={16} /> Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">Open Account</Button>
                </Link>
               </>
             )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="pt-2 pb-3 space-y-1">
            {NAVIGATION.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                  isActive(item.path)
                    ? 'bg-brand-50 border-brand-gold text-brand-900'
                    : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-4 pb-4 border-t border-gray-200">
             {isAuthenticated ? (
               <div className="space-y-2 px-4">
                  <div className="text-sm text-gray-500 mb-2">Signed in as {user?.email}</div>
                  <Link to="/client/dashboard" onClick={() => setIsOpen(false)}>
                    <Button variant="secondary" fullWidth className="mb-2">Client Dashboard</Button>
                  </Link>
                  <Button variant="outline" fullWidth onClick={() => { logout(); setIsOpen(false); }}>Logout</Button>
               </div>
             ) : (
                <div className="space-y-2 px-4">
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" fullWidth>Client Login</Button>
                  </Link>
                  <Link to="/register" onClick={() => setIsOpen(false)}>
                    <Button variant="primary" fullWidth>Open Live Account</Button>
                  </Link>
                </div>
             )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;