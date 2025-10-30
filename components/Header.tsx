
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeftOnRectangleIcon, CalendarDaysIcon, ArrowsRightLeftIcon, BellIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
    }`;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">SlotSwapper</h1>
            <nav className="hidden md:flex items-baseline ml-10 space-x-4">
              <NavLink to="/" end className={navLinkClasses}>
                <CalendarDaysIcon className="h-5 w-5" />
                My Dashboard
              </NavLink>
              <NavLink to="/marketplace" className={navLinkClasses}>
                <ArrowsRightLeftIcon className="h-5 w-5" />
                Marketplace
              </NavLink>
              <NavLink to="/requests" className={navLinkClasses}>
                <BellIcon className="h-5 w-5" />
                Requests
              </NavLink>
            </nav>
          </div>
          <div className="flex items-center">
             <div className="text-right mr-4">
                <p className="text-sm font-medium text-gray-800">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              aria-label="Logout"
            >
              <ArrowLeftOnRectangleIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
       {/* Mobile Nav */}
      <nav className="md:hidden border-t border-gray-200">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex justify-around">
            <NavLink to="/" end className={navLinkClasses}><CalendarDaysIcon className="h-5 w-5" /></NavLink>
            <NavLink to="/marketplace" className={navLinkClasses}><ArrowsRightLeftIcon className="h-5 w-5" /></NavLink>
            <NavLink to="/requests" className={navLinkClasses}><BellIcon className="h-5 w-5" /></NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Header;
