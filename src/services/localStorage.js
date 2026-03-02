import { MOCK_USERS, MOCK_COURSES } from './mockData';

const KEYS = {
  USERS: 'lms_users',
  COURSES: 'lms_courses',
  SESSION: 'lms_session',
};

// Initialize LocalStorage with mock data if empty
export const initializeData = () => {
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(MOCK_USERS));
  }
  if (!localStorage.getItem(KEYS.COURSES)) {
    localStorage.setItem(KEYS.COURSES, JSON.stringify(MOCK_COURSES));
  }
};

const getStoredData = (key) => JSON.parse(localStorage.getItem(key)) || [];
const setStoredData = (key, data) => localStorage.setItem(key, JSON.stringify(data));

export const AuthService = {
  login: (email, password) => {
    const users = getStoredData(KEYS.USERS);
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      const { password, ...userWithoutPass } = user;
      localStorage.setItem(KEYS.SESSION, JSON.stringify(userWithoutPass));
      return { success: true, user: userWithoutPass };
    }
    return { success: false, message: 'Invalid credentials' };
  },


  register: (userData) => {
    const users = getStoredData(KEYS.USERS);
    if (users.find((u) => u.email === userData.email)) {
      return { success: false, message: 'User already exists' };
    }
    const newUser = { ...userData, id: `u${Date.now()}`, avatar: `https://ui-avatars.com/api/?name=${userData.name}` };
    users.push(newUser);
    setStoredData(KEYS.USERS, users);
    
    // Auto-login after register
    const { password, ...userWithoutPass } = newUser;
    localStorage.setItem(KEYS.SESSION, JSON.stringify(userWithoutPass));
    return { success: true, user: userWithoutPass };
  },

  logout: () => {
    localStorage.removeItem(KEYS.SESSION);
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem(KEYS.SESSION));
  },

  // --- NEW: Quiz Logic ---
   saveQuizResult: (courseId, score) => {
    const sessionUser = JSON.parse(localStorage.getItem(KEYS.SESSION));
    const users = JSON.parse(localStorage.getItem(KEYS.USERS));

    if (!sessionUser) return false;

    const userIndex = users.findIndex(u => u.email === sessionUser.email);
    if (userIndex !== -1) {
      // 1. Create a quizResults object if it doesn't exist yet
      if (!users[userIndex].quizResults) {
        users[userIndex].quizResults = {};
      }
      
      // 2. Save the score strictly linked to this specific courseId
      users[userIndex].quizResults[courseId] = score;

      // 3. Save to Main Database
      localStorage.setItem(KEYS.USERS, JSON.stringify(users));

      // 4. Update the current active session
      const { password, ...updatedSessionUser } = users[userIndex];
      localStorage.setItem(KEYS.SESSION, JSON.stringify(updatedSessionUser));
      
      return true;
    }
    return false;
  },

  // --- NEW: Lesson Progress Logic ---
  markLessonComplete: (courseId, lessonId) => {
    const user = JSON.parse(localStorage.getItem(KEYS.SESSION));
    const users = JSON.parse(localStorage.getItem(KEYS.USERS));

    if (!user) return;

    // Initialize progress object if missing
    if (!user.progress) user.progress = {};
    
    // Ensure the course progress is an array
    if (!Array.isArray(user.progress[courseId])) {
        user.progress[courseId] = []; 
    }

    // Only add if not already marked
    if (!user.progress[courseId].includes(lessonId)) {
      user.progress[courseId].push(lessonId);
      
      // Save back to Session
      localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
      
      // Save back to Main Database
      const userIndex = users.findIndex(u => u.email === user.email);
      if (userIndex !== -1) {
        users[userIndex].progress = user.progress;
        localStorage.setItem(KEYS.USERS, JSON.stringify(users));
      }
      return true; // Return true to indicate update happened
    }
    return false; // Lesson was already completed
  }
};

export const CourseService = {
  // Admin sees all courses
  getAll: () => JSON.parse(localStorage.getItem('lms_courses')) || [],
  
  // Students only see approved courses
  getApprovedCourses: () => {
    const courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
    return courses.filter(c => c.status === 'approved' || !c.status);
  },
  
  // Admin Approvals page only sees pending courses
  getPendingCourses: () => {
    const courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
    return courses.filter(c => c.status === 'pending');
  },
  
  getById: (id) => {
    const courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
    return courses.find((c) => c.id === id);
  },

  addCourse: (courseData) => {
    const courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
    const newCourse = { 
      ...courseData, 
      id: `c${Date.now()}`, 
      students: 0, 
      rating: 0, 
      status: 'pending',
      submittedAt: new Date().toLocaleDateString()
    };
    courses.push(newCourse);
    localStorage.setItem('lms_courses', JSON.stringify(courses));
    return newCourse;
  },
  
  getInstructorCourses: (instructorId) => {
    const courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
    return courses.filter(c => c.instructorId === instructorId);
  },

  approveCourse: (id) => {
    const courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
    const index = courses.findIndex(c => c.id === id);
    if (index !== -1) {
      courses[index].status = 'approved';
      localStorage.setItem('lms_courses', JSON.stringify(courses));
      return true;
    }
    return false;
  },

  rejectCourse: (id) => {
    const courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
    const index = courses.findIndex(c => c.id === id);
    if (index !== -1) {
      courses[index].status = 'rejected';
      localStorage.setItem('lms_courses', JSON.stringify(courses));
      return true;
    }
    return false;
  },

  // BULLETPROOF DELETE FUNCTION
  deleteCourse: (id) => {
    try {
      const courses = JSON.parse(localStorage.getItem('lms_courses')) || [];
      const updatedCourses = courses.filter(c => c.id !== id);
      localStorage.setItem('lms_courses', JSON.stringify(updatedCourses));
      return true;
    } catch (error) {
      console.error("Database Error:", error);
      return false;
    }
  }
};
  
  // For Instructor Dashboard
  getInstructorCourses: (instructorId) => {
    return getStoredData(KEYS.COURSES).filter(c => c.instructorId === instructorId);
  }
