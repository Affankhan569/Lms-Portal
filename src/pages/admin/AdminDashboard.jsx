// src/pages/admin/AdminDashboard.jsx
import { Users, BookOpen, DollarSign, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CourseService } from '../../services/localStorage';

// Mock data for the chart [cite: 32, 50]
const enrollmentData = [
  { name: 'Jan', enrollments: 400 },
  { name: 'Feb', enrollments: 300 },
  { name: 'Mar', enrollments: 550 },
  { name: 'Apr', enrollments: 450 },
  { name: 'May', enrollments: 700 },
  { name: 'Jun', enrollments: 650 },
];

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
    <div className={`rounded-lg p-3 ${color}`}>
      <Icon size={24} className="text-white" />
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  </div>
);

const AdminDashboard = () => {
  const allCourses = CourseService.getAll();
  const totalStudents = allCourses.reduce((acc, course) => acc + (course.students || 0), 0);
  const totalRevenue = allCourses.reduce((acc, course) => acc + (course.price * (course.students || 0)), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500">Platform overview and reports. [cite: 30]</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total Users" value="1,250" color="bg-blue-500" />
        <StatCard icon={BookOpen} label="Total Courses" value={allCourses.length} color="bg-purple-500" />
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} color="bg-green-500" />
        <StatCard icon={TrendingUp} label="Active Subscriptions" value="842" color="bg-orange-500" />
      </div>

      {/* Charts Section  */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-bold text-gray-900">Enrollment Statistics [cite: 32]</h2>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
              <Tooltip 
                cursor={{ fill: '#F3F4F6' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="enrollments" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;