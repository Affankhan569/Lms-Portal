// src/pages/student/Quiz.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux'; // <-- NEW IMPORT
import { CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import { CourseService, AuthService } from '../../services/localStorage';
import { loginSuccess } from '../../features/auth/authSlice'; // <-- NEW IMPORT
import toast from 'react-hot-toast';

const Quiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch(); // <-- NEW DISPATCHER
  
  const [course, setCourse] = useState(null);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const data = CourseService.getById(courseId);
    setCourse(data);
  }, [courseId]);

  if (!course) return <div className="p-10 text-center">Loading quiz...</div>;

  const quizData = course.quiz || [];

  const handleOptionSelect = (qIndex, optIndex) => {
    if (isSubmitted) return;
    setAnswers({ ...answers, [qIndex]: optIndex });
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < quizData.length) {
      toast.error('Please answer all questions before submitting.');
      return;
    }

    let correctCount = 0;
    
    quizData.forEach((q, index) => {
      const selectedIndex = answers[index];
      const selectedText = q.options[selectedIndex];
      
      const expectedAnswer = q.answer !== undefined ? q.answer : 
                            (q.correctAnswer !== undefined ? q.correctAnswer : q.correct);

      const normalizedSelectedText = String(selectedText).trim().toLowerCase();
      const normalizedExpectedText = String(expectedAnswer).trim().toLowerCase();
      
      if (
        selectedIndex === expectedAnswer || 
        String(selectedIndex) === String(expectedAnswer) || 
        normalizedSelectedText === normalizedExpectedText
      ) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / quizData.length) * 100);
    setScore(finalScore);
    setIsSubmitted(true);

    // 1. Save result to LocalStorage
    AuthService.saveQuizResult(courseId, finalScore);
    
    // 2. INSTANT SYNC: Tell Redux about the new score so certificates unlock instantly!
    const updatedUser = AuthService.getCurrentUser();
    if (updatedUser) {
      dispatch(loginSuccess(updatedUser));
    }
    
    if (finalScore >= 70) {
      toast.success('Congratulations! You passed the quiz.');
    } else {
      toast.error('You did not pass. Try again!');
    }
  };

  if (quizData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-center">
        <XCircle className="mb-4 h-16 w-16 text-gray-400" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">No Quiz Available</h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">The instructor has not added a quiz to this course yet.</p>
        <button 
          onClick={() => navigate(`/student/course/${courseId}`)}
          className="mt-6 rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
        >
          Back to Course
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-12">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(`/student/course/${courseId}`)}
          className="flex items-center text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
        >
          <ArrowLeft size={16} className="mr-1" /> Back to Course
        </button>
      </div>

      {!isSubmitted ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Final Quiz: {course.title}</h1>
          
          <div className="space-y-8">
            {quizData.map((q, qIndex) => (
              <div key={qIndex} className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  <span className="font-bold text-blue-600">{qIndex + 1}.</span> {q.question}
                </h3>
                <div className="space-y-2">
                  {q.options.map((opt, optIndex) => (
                    <label 
                      key={optIndex} 
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-all ${
                        answers[qIndex] === optIndex 
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                          : 'border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name={`question-${qIndex}`}
                        checked={answers[qIndex] === optIndex}
                        onChange={() => handleOptionSelect(qIndex, optIndex)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={handleSubmit}
            className="mt-8 w-full rounded-lg bg-blue-600 py-3 text-lg font-bold text-white transition-colors hover:bg-blue-700"
          >
            Submit Quiz
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
          {score >= 70 ? (
            <CheckCircle className="mb-4 h-20 w-20 text-green-500" />
          ) : (
            <XCircle className="mb-4 h-20 w-20 text-red-500" />
          )}
          
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Quiz Completed!</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">You scored</p>
          
          <div className={`my-6 text-6xl font-extrabold ${score >= 70 ? 'text-green-500' : 'text-blue-600'}`}>
            {score}%
          </div>
          
          <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">
            {Math.round((score / 100) * quizData.length)} out of {quizData.length} questions correct
          </p>
          
          <button 
            onClick={() => navigate('/student/certificates')}
            className="w-full max-w-sm rounded-lg bg-gray-900 px-6 py-3 font-bold text-white transition-colors hover:bg-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700"
          >
            Go to Certificates
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;