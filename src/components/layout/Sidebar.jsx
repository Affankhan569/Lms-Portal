import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { X, LayoutDashboard, BookOpen, Award, PlusCircle, Users, CheckCircle } from 'lucide-react';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const { user } = useSelector((state) => state.auth);

  let navLinks = [];
  if (user?.role === 'student') {
    navLinks = [
      { path: '/student', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/student/courses', label: 'My Courses', icon: BookOpen },
      { path: '/student/certificates', label: 'Certificates', icon: Award },
    ];
  } else if (user?.role === 'instructor') {
    navLinks = [
      { path: '/instructor', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/instructor/courses', label: 'My Courses', icon: BookOpen },
      { path: '/instructor/create-course', label: 'Create Course', icon: PlusCircle },
      { path: '/instructor/students', label: 'Students', icon: Users },
    ];
  } else if (user?.role === 'admin') {
     navLinks = [
      { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/admin/approvals', label: 'Course Approvals', icon: CheckCircle },
      { path: '/admin/users', label: 'Manage Users', icon: Users },
    ];
  }

  return (
    <>
      {/* Dark Mobile Background Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-900/60 backdrop-blur-sm md:hidden transition-opacity"
          onClick={closeSidebar}
        />
      )}

      {/* The Sidebar Box (Always fixed, slides in and out) */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#0b1120] text-white transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b border-gray-800">
          <h2 className="text-xl font-bold tracking-wider text-white">LMS PORTAL</h2>
          <button onClick={closeSidebar} className="text-gray-400 hover:text-white md:hidden">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6">
          <nav className="space-y-1 px-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/student' || link.path === '/instructor' || link.path === '/admin'}
                  onClick={closeSidebar} 
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`
                  }
                >
                  <Icon size={20} />
                  {link.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-gray-800 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-gray-800/50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="truncate text-sm font-bold text-white">{user?.name}</p>
              <p className="truncate text-xs text-gray-400 capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;