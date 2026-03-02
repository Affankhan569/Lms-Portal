// src/components/layout/DashboardLayout.jsx
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet /> {/* This is where your page content will appear */}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;