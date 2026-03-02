// src/pages/admin/AdminReports.jsx
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CourseService } from '../../services/localStorage';

// Colors for the Pie Chart
const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B'];

const AdminReports = () => {
  const allCourses = CourseService.getAll();

  // Calculate data for the Pie Chart (Courses by Category)
  const categoryData = allCourses.reduce((acc, course) => {
    const existing = acc.find(item => item.name === course.category);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: course.category, value: 1 });
    }
    return acc;
  }, []);

  // If no courses exist, provide some mock data for the chart to render
  const chartData = categoryData.length > 0 ? categoryData : [
    { name: 'Development', value: 4 },
    { name: 'Business', value: 2 },
    { name: 'Design', value: 1 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-500">In-depth statistics and course completion data.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Category Distribution Chart */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">Courses by Category</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Health / Quick Stats */}
        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500">Average Course Completion Rate</h3>
            <p className="mt-2 text-3xl font-bold text-green-600">68%</p>
            <p className="mt-1 text-sm text-gray-400">+5% from last month</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500">Average Quiz Score</h3>
            <p className="mt-2 text-3xl font-bold text-blue-600">82%</p>
            <p className="mt-1 text-sm text-gray-400">Across all active students</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500">Server Status</h3>
            <div className="mt-2 flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
              </span>
              <span className="text-lg font-bold text-gray-900">All Systems Operational</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Completion Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900">Course Completion Stats</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-4">Course Name</th>
                <th className="px-6 py-4">Instructor</th>
                <th className="px-6 py-4">Total Enrolled</th>
                <th className="px-6 py-4">Completion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {allCourses.map((course, index) => {
                // Generate a mock completion rate for demonstration
                const mockCompletion = Math.floor(Math.random() * 40) + 40; 
                return (
                  <tr key={course.id || index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{course.title}</td>
                    <td className="px-6 py-4">{course.instructorName}</td>
                    <td className="px-6 py-4">{course.students || Math.floor(Math.random() * 100)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="w-8 font-medium">{mockCompletion}%</span>
                        <div className="h-2 w-24 rounded-full bg-gray-200">
                          <div 
                            className="h-2 rounded-full bg-blue-500" 
                            style={{ width: `${mockCompletion}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {allCourses.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">No data available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;