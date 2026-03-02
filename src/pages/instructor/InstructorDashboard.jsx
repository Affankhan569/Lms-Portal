// src/pages/instructor/InstructorDashboard.jsx
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Users, BookOpen, DollarSign, PlusCircle, Edit, Trash2 } from 'lucide-react';
import { CourseService } from '../../services/localStorage';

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

const InstructorDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [myCourses, setMyCourses] = useState([]);

  useEffect(() => {
    if (user?.id) {
      const courses = CourseService.getInstructorCourses(user.id);
      setMyCourses(courses);
    }
  }, [user]);

  // Calculate dummy stats
  const totalStudents = myCourses.reduce((acc, course) => acc + (course.students || 0), 0);
  const totalRevenue = myCourses.reduce((acc, course) => acc + (course.price * (course.students || 0)), 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Instructor Dashboard</h1>
          <p className="text-gray-500">Welcome back, {user?.name}. Here is your course overview.</p>
        </div>
        <Link 
          to="/instructor/create-course"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          <PlusCircle size={20} />
          Create New Course
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <StatCard icon={BookOpen} label="Active Courses" value={myCourses.length} color="bg-blue-500" />
        <StatCard icon={Users} label="Total Students" value={totalStudents} color="bg-purple-500" />
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} color="bg-green-500" />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900">My Courses</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Students</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {myCourses.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center">No courses created yet.</td>
                </tr>
              ) : (
                myCourses.map((course) => (
                  <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{course.title}</td>
                    <td className="px-6 py-4">{course.category}</td>
                    <td className="px-6 py-4">${course.price}</td>
                    <td className="px-6 py-4">{course.students || 0}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button className="text-blue-600 hover:text-blue-800"><Edit size={18} /></button>
                        <button className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;