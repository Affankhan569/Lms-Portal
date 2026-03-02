export const MOCK_USERS = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@lms.com',
    password: 'password123',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
  },
  {
    id: 'u2',
    name: 'John Instructor',
    email: 'instructor@lms.com',
    password: 'password123',
    role: 'instructor',
    avatar: 'https://ui-avatars.com/api/?name=John+Instructor&background=random',
    bio: 'Senior React Developer with 10 years of experience.',
  },
  {
    id: 'u3',
    name: 'Alice Student',
    email: 'student@lms.com',
    password: 'password123',
    role: 'student',
    avatar: 'https://ui-avatars.com/api/?name=Alice+Student&background=random',
    enrolledCourses: ['c1'],
    progress: { 'c1': 45 },
  },
];

export const MOCK_COURSES = [
  {
    id: 'c1',
    title: 'Complete React Guide 2026',
    instructorId: 'u2',
    instructorName: 'John Instructor',
    category: 'Development',
    price: 49.99,
    rating: 4.8,
    students: 120,
    thumbnail: 'https://placehold.co/600x400/png?text=React+Course',
    description: 'Master React.js from scratch including Hooks, Redux, and Next.js.',
    lessons: [
      { 
        id: 'l1', 
        title: 'Introduction to React', 
        duration: '10:00', 
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' 
      },
      { 
        id: 'l2', 
        title: 'Understanding Components', 
        duration: '15:30', 
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' 
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is a React Component?',
        options: ['A function or class', 'A database', 'A server', 'An API'],
        correctAnswer: 0
      },
      {
        id: 'q2',
        question: 'Which hook is used for side effects?',
        options: ['useState', 'useEffect', 'useContext', 'useReducer'],
        correctAnswer: 1
      },
      {
        id: 'q3',
        question: 'What is JSX?',
        options: ['JavaScript XML', 'Java Syntax Extension', 'JSON Xylophone', 'None'],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 'c2',
    title: 'Advanced JavaScript Patterns',
    instructorId: 'u2',
    instructorName: 'John Instructor',
    category: 'Development',
    price: 39.99,
    rating: 4.5,
    students: 85,
    thumbnail: 'https://placehold.co/600x400/png?text=JS+Patterns',
    description: 'Deep dive into closures, prototypes, and async programming.',
    lessons: [],
    quiz: []
  },
];