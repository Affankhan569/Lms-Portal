// src/pages/student/StudentCertificates.jsx
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Award, Download, Lock } from 'lucide-react';
import { CourseService } from '../../services/localStorage';
import toast from 'react-hot-toast';

const StudentCertificates = () => {
  const { user } = useSelector((state) => state.auth);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Fetch all approved courses
    setCourses(CourseService.getApprovedCourses() || []);
  }, []);

  const handleDownload = (courseTitle) => {
    // In a real app, this would generate a PDF.
    toast.success(`Downloading certificate for ${courseTitle}...`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Certificates</h1>
        <p className="text-gray-500 dark:text-gray-400">View and download certificates for completed courses.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          // Check the specific user's quizResults dictionary for THIS course's ID
          const userScore = user?.quizResults?.[course.id];
          const isUnlocked = userScore >= 70; // Must be 70% or higher to unlock

          return (
            <div 
              key={course.id} 
              className={`relative overflow-hidden rounded-xl border p-6 transition-all ${
                isUnlocked 
                  ? 'border-blue-200 bg-white shadow-sm hover:shadow-md dark:border-blue-900/50 dark:bg-gray-900' 
                  : 'border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/50'
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${
                  isUnlocked ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-200 text-gray-400 dark:bg-gray-700'
                }`}>
                  <Award size={24} />
                </div>
                {isUnlocked && (
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    Score: {userScore}%
                  </span>
                )}
              </div>

              <h3 className={`mb-1 text-lg font-bold ${isUnlocked ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                {course.title}
              </h3>
              <p className="mb-6 text-sm text-gray-500 dark:text-gray-500">
                Instructor: {course.instructorName}
              </p>

              {isUnlocked ? (
                <button 
                  onClick={() => handleDownload(course.title)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700"
                >
                  <Download size={18} /> Download PDF
                </button>
              ) : (
                <div className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-200 py-2.5 text-sm font-medium text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                  <Lock size={18} /> Complete Quiz to Unlock
                </div>
              )}
            </div>
          );
        })}
        
        {courses.length === 0 && (
          <div className="col-span-full rounded-xl border border-dashed border-gray-300 py-12 text-center dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400">No courses available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentCertificates;