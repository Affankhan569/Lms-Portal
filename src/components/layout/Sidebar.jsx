// src/components/layout/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  LayoutDashboard, BookOpen, GraduationCap, 
  Users, FileCheck, BarChart3, PlusCircle, Video 
} from 'lucide-react';
import { ROLES } from '../../utils/constants';

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const menus = {
    [ROLES.STUDENT]: [
      { label: 'Dashboard', path: '/student', icon: <LayoutDashboard size={20} /> },
      { label: 'My Courses', path: '/student/courses', icon: <BookOpen size={20} /> },
      // Ensure this path matches the route in App.jsx
      { label: 'Certificates', path: '/student/certificates', icon: <GraduationCap size={20} /> },
    ],
    [ROLES.INSTRUCTOR]: [
      { label: 'Dashboard', path: '/instructor', icon: <LayoutDashboard size={20} /> },
      { label: 'My Courses', path: '/instructor/courses', icon: <BookOpen size={20} /> },
      { label: 'Create Course', path: '/instructor/create-course', icon: <PlusCircle size={20} /> },
      { label: 'Students', path: '/instructor/students', icon: <Users size={20} /> },
    ],
    [ROLES.ADMIN]: [
      { label: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
      { label: 'Manage Users', path: '/admin/users', icon: <Users size={20} /> },
      { label: 'Course Approvals', path: '/admin/approvals', icon: <FileCheck size={20} /> },
      { label: 'Reports', path: '/admin/reports', icon: <BarChart3 size={20} /> },
    ],
  };

  const currentMenu = menus[user?.role] || [];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white transition-all">
      <div className="flex h-16 items-center justify-center border-b border-slate-800">
        <h1 className="text-xl font-bold tracking-wider">LMS PORTAL</h1>
      </div>
      
      <nav className="mt-6 px-4">
        <ul className="space-y-2">
          {currentMenu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="absolute bottom-8 w-full px-4">
        <div className="flex items-center gap-3 rounded-lg bg-slate-800 p-3">
          <img 
            src={user?.avatar || 'https://via.placeholder.com/40'} 
            alt="Profile" 
            className="h-10 w-10 rounded-full border border-slate-600"
          />
          <div>
            <p className="text-sm font-semibold text-white">{user?.name}</p>
            <p className="text-xs capitalize text-slate-400">{user?.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;