import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const DashboardLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-gray-50 text-gray-900 overflow-hidden">
      
      <Sidebar 
        isOpen={isMobileMenuOpen} 
        closeSidebar={() => setIsMobileMenuOpen(false)} 
      />
      
      <div className="flex flex-1 flex-col h-screen w-full transition-all duration-300 md:pl-64">
        <Navbar toggleMobileMenu={() => setIsMobileMenuOpen(true)} />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 bg-gray-50 transition-colors dark:bg-gray-950 dark:text-gray-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;