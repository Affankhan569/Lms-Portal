import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import ProtectedRoute from './components/guard/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';
import { ROLES } from './utils/constants';
import { Toaster } from 'react-hot-toast';

// --- STUDENT PAGES ---
import StudentDashboard from './pages/student/StudentDashboard';
import StudentCourses from './pages/student/StudentCourses';
import CoursePlayer from './pages/student/CoursePlayer';
import Quiz from './pages/student/Quiz';
import StudentCertificates from './pages/student/StudentCertificates';

// --- INSTRUCTOR PAGES ---
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import InstructorCourses from './pages/instructor/InstructorCourses';
import CreateCourse from './pages/instructor/CreateCourse';
import InstructorStudents from './pages/instructor/InstructorStudents';

// --- ADMIN PAGES ---
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminReports from './pages/admin/AdminReports';
import AdminApprovals from './pages/admin/AdminApprovals';
// --- PLACEHOLDERS ---
// I have deleted AdminDashboard and InstructorDashboard placeholders from here!
const Unauthorized = () => <div className="p-10 text-red-500"><h1>Unauthorized Access</h1></div>;

function App() {
  return (
    <Router>
    <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#363636',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            borderRadius: '0.5rem',
            padding: '16px',
          },
        }} 
      />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Protected Routes wrapped in DashboardLayout */}
        <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT, ROLES.INSTRUCTOR, ROLES.ADMIN]} />}>
          <Route element={<DashboardLayout />}>
            
            {/* Student Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]} />}>
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/student/courses" element={<StudentCourses />} />
              <Route path="/student/course/:courseId" element={<CoursePlayer />} />
              <Route path="/student/quiz/:courseId" element={<Quiz />} />
              <Route path="/student/certificates" element={<StudentCertificates />} />
            </Route>

            {/* Instructor Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.INSTRUCTOR]} />}>
              <Route path="/instructor" element={<InstructorDashboard />} />
              <Route path="/instructor/courses" element={<InstructorCourses />} />
              <Route path="/instructor/create-course" element={<CreateCourse />} />
              <Route path="/instructor/students" element={<InstructorStudents />} />
            </Route>

          {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/approvals" element={<AdminApprovals />} /> {/* <-- FIXED ROUTE */}
              <Route path="/admin/reports" element={<AdminReports />} />
            </Route>

          </Route>
        </Route>

        {/* Default Redirect */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;