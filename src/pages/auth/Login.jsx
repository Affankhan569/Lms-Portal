// src/pages/auth/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Mail, Lock, User, Shield, GraduationCap, LogIn, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import { AuthService } from '../../services/localStorage';
import { loginSuccess } from '../../features/auth/authSlice';

// Note: Ensure you are importing your actual Redux login action here!
// If your action is named differently, update it below in the handleSubmit.
// import { setCredentials } from '../../features/auth/authSlice'; 

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // State for tabs and form
  const [activeTab, setActiveTab] = useState('student');
  const [email, setEmail] = useState('student@lms.com');
  const [password, setPassword] = useState('password123');

  const tabs = [
    { id: 'student', label: 'Student', icon: User },
    { id: 'instructor', label: 'Instructor', icon: GraduationCap },
    { id: 'admin', label: 'Admin', icon: Shield },
  ];

  // Auto-fill credentials when switching tabs to make testing easy
  const handleTabChange = (roleId) => {
    setActiveTab(roleId);
    if (roleId === 'student') {
      setEmail('student@lms.com');
      setPassword('password123');
    } else if (roleId === 'instructor') {
      setEmail('instructor@lms.com');
      setPassword('password123');
    } else if (roleId === 'admin') {
      setEmail('admin@lms.com');
      setPassword('password123');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const response = AuthService.login(email, password);

    if (response.success) {
      
      // REPLACE THE DISPATCH LINE WITH THIS:
     dispatch(loginSuccess(response.user));
      
      toast.success(`Welcome back, ${response.user.name}!`);
      
      if (response.user.role === 'admin') {
        navigate('/admin');
      } else if (response.user.role === 'instructor') {
        navigate('/instructor');
      } else {
        navigate('/student');
      }
    } else {
      toast.error('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 transition-colors duration-500 dark:from-gray-950 dark:to-gray-900">
      
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl transition-colors duration-500 dark:border dark:border-gray-800 dark:bg-gray-900">
        
        {/* Header Section */}
        <div className="bg-blue-600 p-8 text-center dark:bg-blue-900">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <BookOpen size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">LMS Portal</h1>
          <p className="mt-1 text-sm text-blue-100">Sign in to access your dashboard</p>
        </div>

        <div className="p-8">
          {/* Role Selection Tabs */}
          <div className="mb-8 flex rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-blue-600 shadow-sm dark:bg-gray-700 dark:text-blue-400'
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  <Icon size={16} />
                  <span className="hidden sm:block">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-900 transition-all focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:bg-gray-900"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <a href="#" className="text-xs font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-900 transition-all focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:bg-gray-900"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]"
            >
              <LogIn size={20} />
              Sign In
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Login;