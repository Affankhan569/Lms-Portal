// src/pages/instructor/CreateCourse.jsx
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, Plus, Trash2, HelpCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { CourseService } from '../../services/localStorage';

const CreateCourse = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  
  // Basic Info State
  const [courseData, setCourseData] = useState({
    title: '',
    category: 'Development',
    price: '',
    description: '',
    thumbnail: 'https://placehold.co/600x400/png?text=New+Course',
  });

  // Lessons State
  const [lessons, setLessons] = useState([]);
  const [newLesson, setNewLesson] = useState({ title: '', duration: '', videoUrl: '' });

  // Quiz State
  const [quiz, setQuiz] = useState([]);

  // --- Lesson Handlers ---
  const handleAddLesson = () => {
    if (newLesson.title && newLesson.videoUrl) {
      setLessons([...lessons, { ...newLesson, id: `l${Date.now()}` }]);
      setNewLesson({ title: '', duration: '', videoUrl: '' });
    } else {
      toast.error("Please provide both a title and video URL for the lesson.");
    }
  };

  const handleRemoveLesson = (id) => {
    setLessons(lessons.filter(l => l.id !== id));
  };

  // --- Quiz Handlers ---
  const handleAddQuestion = () => {
    setQuiz([...quiz, {
      id: `q${Date.now()}`,
      question: '',
      options: ['', '', '', ''],
      answer: 0 // Default to the first option being correct
    }]);
  };

  const handleRemoveQuestion = (id) => {
    setQuiz(quiz.filter(q => q.id !== id));
  };

  const updateQuestionText = (id, text) => {
    setQuiz(quiz.map(q => q.id === id ? { ...q, question: text } : q));
  };

  const updateOptionText = (qId, optIndex, text) => {
    setQuiz(quiz.map(q => {
      if (q.id === qId) {
        const newOptions = [...q.options];
        newOptions[optIndex] = text;
        return { ...q, options: newOptions };
      }
      return q;
    }));
  };

  const updateCorrectAnswer = (qId, optIndex) => {
    setQuiz(quiz.map(q => q.id === qId ? { ...q, answer: optIndex } : q));
  };

  // --- Submit Handler ---
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (lessons.length === 0) {
      toast.error('Please add at least one lesson before publishing!');
      return;
    }

    // Basic Quiz Validation (ensure questions have text if added)
    const isValidQuiz = quiz.every(q => q.question.trim() !== '' && q.options.every(o => o.trim() !== ''));
    if (quiz.length > 0 && !isValidQuiz) {
      toast.error('Please fill out all question and option fields in the quiz builder.');
      return;
    }

    const newCourse = {
      ...courseData,
      instructorId: user.id,
      instructorName: user.name,
      price: parseFloat(courseData.price) || 0,
      lessons: lessons,
      quiz: quiz // Now dynamically populated!
    };

    CourseService.addCourse(newCourse);
    toast.success('Course created successfully! Sent to Admin for review.');
    navigate('/instructor/courses');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Create New Course</h1>
        <p className="text-gray-500">Fill in the details below to publish a new course.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* --- 1. Basic Info --- */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">1. Basic Information</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">Course Title</label>
              <input 
                type="text" required
                className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                value={courseData.title}
                onChange={(e) => setCourseData({...courseData, title: e.target.value})}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Category</label>
              <select 
                className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                value={courseData.category}
                onChange={(e) => setCourseData({...courseData, category: e.target.value})}
              >
                <option>Development</option>
                <option>Business</option>
                <option>Design</option>
                <option>Marketing</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Price ($)</label>
              <input 
                type="number" step="0.01" required
                className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                value={courseData.price}
                onChange={(e) => setCourseData({...courseData, price: e.target.value})}
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
              <textarea 
                rows="4" required
                className="w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                value={courseData.description}
                onChange={(e) => setCourseData({...courseData, description: e.target.value})}
              ></textarea>
            </div>
          </div>
        </div>

        {/* --- 2. Lessons Section --- */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">2. Manage Lessons</h2>
          
          {lessons.length > 0 && (
            <div className="mb-6 space-y-3">
              {lessons.map((lesson, index) => (
                <div key={lesson.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-3 bg-gray-50">
                  <div>
                    <span className="font-semibold text-gray-800">Lesson {index + 1}: </span>
                    <span className="text-gray-600">{lesson.title} ({lesson.duration})</span>
                  </div>
                  <button type="button" onClick={() => handleRemoveLesson(lesson.id)} className="text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="rounded-lg bg-gray-50 p-4 border border-gray-200">
            <h3 className="mb-3 text-sm font-bold text-gray-700">Add New Lesson</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input 
                type="text" placeholder="Lesson Title"
                className="w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                value={newLesson.title} onChange={(e) => setNewLesson({...newLesson, title: e.target.value})}
              />
              <input 
                type="text" placeholder="Duration (e.g., 10:30)"
                className="w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                value={newLesson.duration} onChange={(e) => setNewLesson({...newLesson, duration: e.target.value})}
              />
              <div className="md:col-span-2">
                <label className="mb-1 block text-sm font-medium text-gray-700">Video File / URL</label>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <input 
                      type="text" placeholder="https://... (e.g., YouTube embed URL)"
                      className="w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                      value={newLesson.videoUrl} onChange={(e) => setNewLesson({...newLesson, videoUrl: e.target.value})}
                    />
                  </div>
                  <button type="button" className="flex items-center gap-2 rounded-lg bg-gray-200 px-4 py-2 font-medium text-gray-700 hover:bg-gray-300">
                    <UploadCloud size={18} /> Upload
                  </button>
                </div>
              </div>
              <div className="md:col-span-2">
                <button 
                  type="button" onClick={handleAddLesson}
                  className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 font-medium text-white hover:bg-gray-900"
                >
                  <Plus size={18} /> Add Lesson
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --- 3. Final Quiz Builder --- */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">3. Final Quiz Builder (Optional)</h2>
            <button 
              type="button" 
              onClick={handleAddQuestion}
              className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
            >
              <Plus size={16} /> Add Question
            </button>
          </div>

          {quiz.length === 0 ? (
            <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center">
              <HelpCircle className="mx-auto mb-2 h-8 w-8 text-gray-400" />
              <p className="text-sm text-gray-500">No questions added yet. Click "Add Question" to build a final quiz.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {quiz.map((q, index) => (
                <div key={q.id} className="relative rounded-lg border border-gray-200 bg-gray-50 p-4">
                  
                  {/* Delete Question Button */}
                  <button 
                    type="button" 
                    onClick={() => handleRemoveQuestion(q.id)}
                    className="absolute right-4 top-4 text-gray-400 hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>

                  <h3 className="mb-3 text-sm font-bold text-gray-800">Question {index + 1}</h3>
                  
                  <input 
                    type="text" 
                    placeholder="Enter your question here..."
                    className="mb-4 w-full rounded-lg border border-gray-300 p-2.5 focus:border-blue-500 focus:outline-none"
                    value={q.question}
                    onChange={(e) => updateQuestionText(q.id, e.target.value)}
                  />

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {q.options.map((opt, optIndex) => (
                      <div key={optIndex} className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-2">
                        <input 
                          type="radio" 
                          name={`correct-answer-${q.id}`} 
                          checked={q.answer === optIndex}
                          onChange={() => updateCorrectAnswer(q.id, optIndex)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          title="Mark as correct answer"
                        />
                        <input 
                          type="text" 
                          placeholder={`Option ${optIndex + 1}`}
                          className="flex-1 border-none bg-transparent focus:outline-none text-sm"
                          value={opt}
                          onChange={(e) => updateOptionText(q.id, optIndex, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-gray-500">Select the radio button next to the correct answer.</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 text-lg font-bold text-white transition-colors hover:bg-blue-700 shadow-md">
          Publish Course
        </button>
      </form>
    </div>
  );
};

export default CreateCourse;