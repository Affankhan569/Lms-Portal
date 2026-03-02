// src/pages/instructor/InstructorStudents.jsx
import { Search, Mail } from 'lucide-react';

// Using mock data for the UI representation of the progress table
const MOCK_STUDENTS = [
  { id: 1, name: 'Alice Student', email: 'student@lms.com', course: 'Complete React Guide 2026', progress: 100, score: 85 },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', course: 'Complete React Guide 2026', progress: 45, score: 0 },
  { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', course: 'Advanced JavaScript Patterns', progress: 10, score: 0 },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', course: 'Complete React Guide 2026', progress: 80, score: 92 },
];

const ProgressBar = ({ progress }) => (
  <div className="w-full max-w-[150px]">
    <div className="mb-1 flex justify-between text-xs text-gray-500">
      <span>{progress}%</span>
    </div>
    <div className="h-2 w-full rounded-full bg-gray-200">
      <div 
        className={`h-2 rounded-full ${progress === 100 ? 'bg-green-500' : 'bg-blue-600'}`} 
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  </div>
);

const InstructorStudents = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Progress</h1>
          <p className="text-gray-500">Track the performance of students enrolled in your courses.</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search students..." 
            className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 focus:border-blue-500 focus:outline-none md:w-80"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Enrolled Course</th>
                <th className="px-6 py-4">Progress</th>
                <th className="px-6 py-4">Quiz Score</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {MOCK_STUDENTS.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{student.name}</div>
                    <div className="text-xs text-gray-500">{student.email}</div>
                  </td>
                  <td className="px-6 py-4 font-medium">{student.course}</td>
                  <td className="px-6 py-4">
                    <ProgressBar progress={student.progress} />
                  </td>
                  <td className="px-6 py-4">
                    {student.score > 0 ? (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                        {student.score}%
                      </span>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-100">
                      <Mail size={14} /> Message
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InstructorStudents;