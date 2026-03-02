import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { LogOut, Sun, Moon, Menu } from 'lucide-react';
import { AuthService } from '../../services/localStorage';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ toggleMobileMenu }) => { 
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const handleLogout = () => {
    AuthService.logout();
    window.location.href = '/login';
  };

  return (
    <nav className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm transition-colors duration-200 dark:border-gray-800 dark:bg-gray-900 sm:px-6">
      
      {/* Left Side: Mobile Menu Button */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleMobileMenu}
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 md:hidden"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Right Side: Theme, Profile, Logout */}
      <div className="flex items-center gap-3 sm:gap-4">
        
        <button 
          onClick={toggleTheme}
          className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="hidden text-right md:block">
          <p className="text-sm font-bold text-gray-900 dark:text-white">{user?.name}</p>
          <p className="text-xs font-medium capitalize text-gray-500 dark:text-gray-400">{user?.role}</p>
        </div>
        
        <img 
          src={user?.avatar || "https://ui-avatars.com/api/?name=User"} 
          alt="Profile" 
          className="h-8 w-8 cursor-pointer rounded-full border border-gray-200 object-cover dark:border-gray-700 sm:h-9 sm:w-9" 
        />
        
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg bg-red-50 px-2 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 sm:px-3"
        >
          <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;