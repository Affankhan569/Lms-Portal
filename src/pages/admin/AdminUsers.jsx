// src/pages/admin/AdminUsers.jsx
import { useState, useEffect } from 'react';
import { Search, Edit, Trash2, Shield, User, GraduationCap } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('lms_users')) || [];
    setUsers(storedUsers);
  }, []);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // We now pass the entire user object to check their role
  const handleDelete = (targetUser) => {
    // 1. Safety Check: Prevent deleting ANY Admin account
    if (targetUser.role === 'admin') {
      toast.error(`Action Denied: You cannot delete an Admin account (${targetUser.name}).`);
      return;
    }

    // 2. Standard delete confirmation for Instructors and Students
    if (window.confirm(`Are you sure you want to delete ${targetUser.name}?`)) {
      const updatedUsers = users.filter(u => u.email !== targetUser.email);
      setUsers(updatedUsers);
      localStorage.setItem('lms_users', JSON.stringify(updatedUsers));
      
      toast.success(`${targetUser.name} deleted successfully!`);
    }
  };

  const getRoleIcon = (role) => {
    if (role === 'admin') return <Shield size={16} className="text-red-500" />;
    if (role === 'instructor') return <GraduationCap size={16} className="text-purple-500" />;
    return <User size={16} className="text-blue-500" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-500">Manage students, instructors, and admins.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" placeholder="Search users..." 
            className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 focus:border-blue-500 focus:outline-none md:w-80"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full" />
                      <div>
                        <div className="font-semibold text-gray-900">{user.name}</div>
                        <div className="text-xs text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 capitalize">
                      {getRoleIcon(user.role)}
                      <span className="font-medium text-gray-700">{user.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">Active</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button className="text-gray-400 transition-colors hover:text-blue-600">
                        <Edit size={18} />
                      </button>
                      
                      {/* DELETE BUTTON: Always clickable now, logic handled in JS */}
                      <button 
                        onClick={() => handleDelete(user)}
                        className="text-gray-400 transition-colors hover:text-red-600"
                        title={`Delete ${user.name}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;