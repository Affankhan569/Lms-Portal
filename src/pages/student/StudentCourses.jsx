// src/pages/student/StudentCourses.jsx
import { useState, useEffect } from 'react';
import { Search, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CourseService } from '../../services/localStorage';

const StudentCourses = () => {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Safely fetch only the approved courses
    const approvedCourses = CourseService.getApprovedCourses() || [];
    setCourses(approvedCourses);
  }, []);

  // Filter courses based on the search input
  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructorName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Courses</h1>
          <p className="text-gray-500 dark:text-gray-400">Browse and enroll in available courses.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white md:w-80"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course.id} className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
              <img src={course.thumbnail} alt={course.title} className="h-40 w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">{course.category}</span>
                  <span className="font-bold text-green-600">${course.price}</span>
                </div>
                <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-white">{course.title}</h3>
                <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">By {course.instructorName || 'Unknown Instructor'}</p>

                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                  <Link
                    to={`/student/course/${course.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-50 py-2 font-semibold text-blue-600 transition-colors hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40"
                  >
                    <PlayCircle size={18} /> View Course
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full rounded-xl border border-dashed border-gray-300 py-12 text-center dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400">No approved courses found. Check back later!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentCourses;