import React, { useState } from 'react';
import { Menu, X, LogIn, LogOut, Calendar, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const { user, profile, signIn, logout, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const NavItem = ({ href, children, icon: Icon }: any) => (
    <a 
      href={href} 
      className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-700 hover:bg-brand-light hover:text-brand transition-colors text-sm font-medium"
      onClick={() => setIsOpen(false)}
    >
      {Icon && <Icon size={18} />}
      <span>{children}</span>
    </a>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl italic">E</div>
            <span className="text-xl font-serif font-semibold tracking-tight text-brand-dark">에코 청소</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <NavItem href="#home">홈</NavItem>
            <NavItem href="#services">서비스</NavItem>
            <NavItem href="#about">회사소개</NavItem>
            {user ? (
              <div className="flex items-center space-x-4 border-l pl-4 border-gray-200">
                <NavItem href="#my-bookings" icon={Calendar}>예약확인</NavItem>
                {isAdmin && <NavItem href="#admin" icon={ShieldCheck}>관리자</NavItem>}
                <button 
                  onClick={logout}
                  className="flex items-center space-x-1 text-gray-500 hover:text-red-600 px-3 py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  <LogOut size={16} />
                  <span>로그아웃</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={signIn}
                className="flex items-center space-x-2 bg-brand text-white px-5 py-2 rounded-full hover:bg-brand-dark transition-all transform hover:scale-105 active:scale-95 shadow-sm"
              >
                <LogIn size={18} />
                <span className="font-medium">로그인</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 p-2 hover:bg-gray-100 rounded-md"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <NavItem href="#home">홈</NavItem>
              <NavItem href="#services">서비스</NavItem>
              <NavItem href="#about">회사소개</NavItem>
              {user ? (
                <>
                  <NavItem href="#my-bookings" icon={Calendar}>예약확인</NavItem>
                  {isAdmin && <NavItem href="#admin" icon={ShieldCheck}>관리자</NavItem>}
                  <button 
                    onClick={logout}
                    className="w-full flex items-center space-x-2 px-3 py-3 text-red-600 font-medium"
                  >
                    <LogOut size={18} />
                    <span>로그아웃</span>
                  </button>
                </>
              ) : (
                <button 
                  onClick={signIn}
                  className="w-full flex items-center justify-center space-x-2 bg-brand text-white px-5 py-3 rounded-xl mt-4"
                >
                  <LogIn size={20} />
                  <span className="font-bold">로그인</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
