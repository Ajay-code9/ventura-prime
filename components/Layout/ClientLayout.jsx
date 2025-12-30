import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, User, CreditCard, Settings, LogOut, FileText } from 'lucide-react';
import { APP_NAME } from '../../constants';

const ClientLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const menu = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/client/dashboard' },
    { label: 'My Profile', icon: User, path: '/client/profile' },
    { label: 'Funds', icon: CreditCard, path: '/client/funds' },
    { label: 'Trading Accounts', icon: FileText, path: '/client/accounts' },
    { label: 'Settings', icon: Settings, path: '/client/settings' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-brand-900 text-white flex-shrink-0 flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-brand-800">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-gold flex items-center justify-center text-brand-900 font-bold font-serif text-lg rounded-sm">V</div>
              <span className="font-serif font-bold text-lg tracking-tight text-white">{APP_NAME}</span>
            </Link>
        </div>
        
        <div className="p-6 border-b border-brand-800 bg-brand-950/30">
            <div className="text-sm text-gray-400 mb-1">Welcome back,</div>
            <div className="font-bold text-lg">{user?.firstName} {user?.lastName}</div>
            <div className="text-xs text-brand-gold mt-1">ID: {user?.id}</div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menu.map((item) => (
                <Link 
                    key={item.path} 
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${isActive(item.path) ? 'bg-brand-gold text-brand-900' : 'text-gray-300 hover:bg-brand-800 hover:text-white'}`}
                >
                    <item.icon size={18} />
                    {item.label}
                </Link>
            ))}
        </nav>

        <div className="p-4 border-t border-brand-800">
            <button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-brand-800 w-full rounded-md transition-colors">
                <LogOut size={18} />
                Logout
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen p-4 md:p-8">
         {children}
      </main>
    </div>
  );
};

export default ClientLayout;