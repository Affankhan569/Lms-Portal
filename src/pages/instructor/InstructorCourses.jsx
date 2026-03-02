// src/pages/instructor/InstructorCourses.jsx
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash2, PlusCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { CourseService } from '../../services/localStorage';

const InstructorCourses = () => {
  const { user } = useSelector((state) => state.auth);
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.id) {
      setCourses(CourseService.getInstructorCourses(user.id));
    }
  }, [user]);

  // NEW: Handle Deletion
 const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course? This will permanently remove it for all students.')) {
      try {
        // 1. Delete from database
        const success = CourseService.deleteCourse(id);
        
        if (success) {
          // 2. Remove from the local state so it instantly disappears from the table
          setCourses(courses.filter(course => course.id !== id));
          
          // 3. Show success notification
          toast.success('Course deleted successfully!');
        } else {
          toast.error("Database failed to delete the course.");
        }
      } catch (error) {
        console.error("Deletion crashed:", error);
        toast.error("Something went wrong!");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Courses</h1>
          <p className="text-gray-500 dark:text-gray-400">Edit, delete, or publish new courses here.</p>
        </div>
        <button
          onClick={() => navigate('/instructor/create-course')}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-700"
        >
          <PlusCircle size={18} /> Create New Course
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-gray-800 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4">Course Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Enrolled Students</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{course.title}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                      {course.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-green-600 dark:text-green-400">${course.price}</td>
                  <td className="px-6 py-4">
                    {course.status === 'pending' && <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">Pending Review</span>}
                    {course.status === 'approved' && <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800 dark:bg-green-900/30 dark:text-green-400">Published</span>}
                    {course.status === 'rejected' && <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-900/30 dark:text-red-400">Rejected</span>}
                    {!course.status && <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800 dark:bg-green-900/30 dark:text-green-400">Published</span>}
                  </td>
                  <td className="px-6 py-4">{course.students || 0}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button className="text-gray-400 transition-colors hover:text-blue-600 dark:hover:text-blue-400">
                        <Edit size={18} />
                      </button>
                      
                      {/* NEW: Attached handleDelete to the Trash button */}
                      <button
                        onClick={() => handleDelete(course.id)}
                        className="text-gray-400 transition-colors hover:text-red-600 dark:hover:text-red-400"
                        title="Delete Course"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {courses.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">No courses found. Create one to get started!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InstructorCourses;