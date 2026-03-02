// src/components/common/CourseCard.jsx
import { Clock, Star, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course, isEnrolled }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md">
      <div className="relative h-48 w-full bg-gray-200">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="h-full w-full object-cover"
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-bold text-gray-800">
          {course.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-900">
          {course.title}
        </h3>
        
        <div className="mb-4 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>{course.instructorName}</span>
          </div>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={14} fill="currentColor" />
            <span>{course.rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-lg font-bold text-blue-600">
            {isEnrolled ? 'Enrolled' : `$${course.price}`}
          </span>
          <Link
            to={`/student/course/${course.id}`}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              isEnrolled 
                ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isEnrolled ? 'Continue Learning' : 'View Details'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;