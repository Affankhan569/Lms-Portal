import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PlayCircle, CheckCircle, ArrowLeft, CheckSquare } from 'lucide-react';
import { CourseService, AuthService } from '../../services/localStorage';
import ProgressBar from '../../components/common/ProgressBar'; // <--- Import

const CoursePlayer = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);

  // Helper to refresh progress
  const loadProgress = () => {
    const user = AuthService.getCurrentUser();
    if (user && user.progress && user.progress[courseId]) {
      // Ensure it's an array (handle legacy data)
      const progressData = Array.isArray(user.progress[courseId]) 
        ? user.progress[courseId] 
        : [];
      setCompletedLessons(progressData);
    }
  };

  useEffect(() => {
    const data = CourseService.getById(courseId);
    if (data) {
      setCourse(data);
      if (data.lessons?.length > 0) setCurrentLesson(data.lessons[0]);
    }
    loadProgress();
  }, [courseId]);

  const handleMarkComplete = () => {
    if (currentLesson) {
      AuthService.markLessonComplete(courseId, currentLesson.id);
      loadProgress(); // Refresh UI
    }
  };

  if (!course) return <div className="p-10">Loading...</div>;

  // Calculate Percentage
  const totalLessons = course.lessons?.length || 0;
  const completedCount = completedLessons.length;
  const progressPercentage = totalLessons === 0 ? 0 : (completedCount / totalLessons) * 100;

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-6 lg:flex-row">
      {/* Left: Video Player */}
      <div className="flex-1 space-y-4">
        <div className="flex items-center justify-between">
            <Link to="/student" className="flex items-center text-sm text-gray-500 hover:text-blue-600">
            <ArrowLeft size={16} className="mr-1" /> Back to Dashboard
            </Link>
            {/* Mark Complete Button */}
            <button 
                onClick={handleMarkComplete}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                    completedLessons.includes(currentLesson?.id)
                    ? 'bg-green-100 text-green-700 cursor-default'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
            >
                {completedLessons.includes(currentLesson?.id) ? (
                    <> <CheckCircle size={16} /> Completed </>
                ) : (
                    <> <CheckSquare size={16} /> Mark as Complete </>
                )}
            </button>
        </div>
        
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow-lg">
          {currentLesson ? (
            <iframe 
              src={currentLesson.videoUrl} 
              className="h-full w-full" 
              allowFullScreen
              title={currentLesson.title}
            ></iframe>
          ) : (
            <div className="flex h-full items-center justify-center text-gray-500">Select a lesson</div>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">{currentLesson?.title}</h1>
          <p className="mt-2 text-gray-600">{course.description}</p>
        </div>
      </div>

      {/* Right: Lesson List */}
      <div className="w-full space-y-4 lg:w-96">
        
        {/* Progress Bar Section */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="mb-2 font-bold text-gray-900">Course Progress</h3>
            <ProgressBar progress={progressPercentage} />
        </div>

        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-4">
            <h3 className="font-bold text-gray-900">Course Content</h3>
            <p className="text-xs text-gray-500">{completedCount} / {totalLessons} Completed</p>
          </div>
          
          <div className="max-h-[400px] overflow-y-auto p-2">
            {course.lessons?.map((lesson, index) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const isActive = currentLesson?.id === lesson.id;
              
              return (
                <button
                    key={lesson.id}
                    onClick={() => setCurrentLesson(lesson)}
                    className={`mb-2 flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors ${
                    isActive ? 'bg-blue-50 ring-1 ring-blue-200' : 'hover:bg-gray-50'
                    }`}
                >
                    <div className="text-gray-400">{index + 1}</div>
                    <div className="flex-1">
                    <p className={`text-sm font-medium ${isActive ? 'text-blue-700' : 'text-gray-700'}`}>
                        {lesson.title}
                    </p>
                    <p className="text-xs text-gray-400">{lesson.duration}</p>
                    </div>
                    {/* Status Icon */}
                    {isCompleted ? (
                        <CheckCircle size={18} className="text-green-500" />
                    ) : isActive ? (
                        <PlayCircle size={18} className="text-blue-500" />
                    ) : (
                        <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                    )}
                </button>
              );
            })}
          </div>
        </div>

        <Link
          to={`/student/quiz/${courseId}`}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 py-3 font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
        >
          <CheckSquare size={20} />
          Take Final Quiz
        </Link>
      </div>
    </div>
  );
};

export default CoursePlayer;