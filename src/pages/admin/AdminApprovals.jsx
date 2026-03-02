// src/pages/admin/AdminApprovals.jsx
import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Eye, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { CourseService } from '../../services/localStorage';

const AdminApprovals = () => {
  const [pendingCourses, setPendingCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch real pending courses from local storage
  useEffect(() => {
    setPendingCourses(CourseService.getPendingCourses());
  }, []);

  const filteredCourses = pendingCourses.filter(course => 
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructorName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApprove = (id) => {
    const success = CourseService.approveCourse(id);
    if (success) {
      setPendingCourses(pendingCourses.filter(course => course.id !== id));
      toast.success('Course approved and published to students!');
    }
  };

  const handleReject = (id) => {
    if (window.confirm('Are you sure you want to reject this course?')) {
      const success = CourseService.rejectCourse(id);
      if (success) {
        setPendingCourses(pendingCourses.filter(course => course.id !== id));
        toast.error('Course rejected and sent back to instructor.');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Course Approvals</h1>
          <p className="text-gray-500">Review and approve new courses submitted by instructors.</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search pending courses..." 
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
                <th className="px-6 py-4">Course Details</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Submitted Date</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredCourses.map((course) => (
                <tr key={course.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{course.title}</div>
                    <div className="text-xs text-gray-500">by {course.instructorName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {course.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-green-600">
                    ${course.price}
                  </td>
                  <td className="px-6 py-4">
                    {course.submittedAt || 'Recently'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleApprove(course.id)}
                        className="flex items-center gap-1 rounded-md bg-green-50 px-2 py-1.5 text-xs font-medium text-green-700 hover:bg-green-100 border border-green-200"
                      >
                        <CheckCircle size={14} /> Approve
                      </button>
                      <button 
                        onClick={() => handleReject(course.id)}
                        className="flex items-center gap-1 rounded-md bg-red-50 px-2 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 border border-red-200"
                      >
                        <XCircle size={14} /> Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCourses.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <CheckCircle size={40} className="mb-2 text-green-400" />
                      <p className="text-lg font-medium">All caught up!</p>
                      <p className="text-sm">There are no pending courses to review.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminApprovals;