import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Award, TrendingUp, PlayCircle } from 'lucide-react';
import { CourseService, AuthService } from '../../services/localStorage'; // Ensure AuthService is imported
import ProgressBar from '../../components/common/ProgressBar'; // <--- Import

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

const StudentDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    // Fetch courses and filter by what the user is enrolled in
    // Note: In a real app, we'd fetch user.enrolledCourses IDs
    const allCourses = CourseService.getApprovedCourses();
    const currentUser = AuthService.getCurrentUser(); // Get fresh user data for progress
    
    // For this mock, we assume user is enrolled in 'c1' if it's in the default mock list
    // Or we check currentUser.enrolledCourses if you implemented that logic.
    // Let's filter manually based on mock data logic:
    const myCourses = allCourses.filter(c => currentUser.enrolledCourses?.includes(c.id) || c.id === 'c1');
    
    // Attach progress to the course object for display
    const coursesWithProgress = myCourses.map(course => {
        const completedIds = currentUser.progress?.[course.id] || [];
        const total = course.lessons?.length || 0;
        const percent = total === 0 ? 0 : (completedIds.length / total) * 100;
        return { ...course, progress: percent };
    });

    setEnrolledCourses(coursesWithProgress);
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Hello, {user?.name || 'Student'}! 👋
        </h1>
        <p className="text-gray-500">Here's an overview of your learning progress.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={BookOpen} label="Enrolled Courses" value={enrolledCourses.length} color="bg-blue-500" />
        <StatCard icon={Clock} label="Hours Learned" value="12.5" color="bg-purple-500" />
        <StatCard icon={Award} label="Certificates" value="0" color="bg-green-500" />
        <StatCard icon={TrendingUp} label="Avg. Score" value="85%" color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Continue Learning Section */}
        <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
            {enrolledCourses.map(course => (
                <div key={course.id} className="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                    <img src={course.thumbnail} alt={course.title} className="h-24 w-40 rounded-lg object-cover" />
                    <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{course.title}</h3>
                        <p className="mb-3 text-sm text-gray-500">{course.instructorName}</p>
                        <ProgressBar progress={course.progress} />
                    </div>
                    <Link 
                        to={`/student/course/${course.id}`}
                        className="rounded-lg bg-blue-50 p-3 text-blue-600 transition-colors hover:bg-blue-100"
                    >
                        <PlayCircle size={24} />
                    </Link>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;