import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeartPulse, Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import useAuthStore from '../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="glass-nav border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-100 p-2 rounded-xl">
                <HeartPulse className="h-6 w-6 text-brand-600" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">SmartHealth</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Home</Link>
            
            {!user ? (
              <Link to="/auth" className="btn-primary">
                Login / Signup
              </Link>
            ) : (
              <>
                {user.role === 'patient' && (
                  <>
                    <Link to="/ai-symptoms" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">AI Checker</Link>
                    <Link to="/doctors" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Find Doctors</Link>
                    <Link to="/patient-dashboard" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Dashboard</Link>
                  </>
                )}
                {user.role === 'doctor' && (
                  <Link to="/doctor-dashboard" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Appointments Dashboard</Link>
                )}
                
                <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <UserIcon className="w-4 h-4 text-brand-500" />
                    {user.name}
                  </div>
                  <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-full hover:bg-red-50">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-100 bg-white"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
              <Link onClick={() => setIsOpen(false)} to="/" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md">Home</Link>
              
              {!user ? (
                <Link onClick={() => setIsOpen(false)} to="/auth" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md">Login / Signup</Link>
              ) : (
                <>
                  {user.role === 'patient' && (
                    <>
                      <Link onClick={() => setIsOpen(false)} to="/ai-symptoms" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md">AI Checker</Link>
                      <Link onClick={() => setIsOpen(false)} to="/doctors" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md">Find Doctors</Link>
                      <Link onClick={() => setIsOpen(false)} to="/patient-dashboard" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md">Dashboard</Link>
                    </>
                  )}
                  {user.role === 'doctor' && (
                    <Link onClick={() => setIsOpen(false)} to="/doctor-dashboard" className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md">Dashboard</Link>
                  )}
                  
                  <button onClick={handleLogout} className="text-left w-full block px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-md">
                    Logout
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
