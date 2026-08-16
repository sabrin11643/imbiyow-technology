import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import CourseCatalog from './pages/CourseCatalog';
import CourseDetail from './pages/CourseDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/student/Dashboard';
import Classroom from './pages/student/Classroom';
import ExamView from './pages/student/ExamView';
import CertificateView from './pages/student/CertificateView';
import AdminShell from './components/admin/AdminShell';
import AdminDashboard from './pages/admin/AdminDashboard';
import CourseManager from './pages/admin/CourseManager';
import CourseBuilder from './pages/admin/CourseBuilder';
import PaymentApprovals from './pages/admin/PaymentApprovals';
import UserManager from './pages/admin/UserManager';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {!isAdminRoute && <Navbar />}
      <main className={isAdminRoute ? '' : 'mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CourseCatalog />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/student/dashboard" element={<Dashboard />} />
          <Route path="/learn/:courseId" element={<Classroom />} />
          <Route path="/exam/:examId" element={<ExamView />} />
          <Route path="/certificate/:certId" element={<CertificateView />} />
          <Route path="/admin/*" element={<AdminShell />}>
            <Route index element={<AdminDashboard />} />
            <Route path="courses" element={<CourseManager />} />
            <Route path="courses/new" element={<CourseBuilder />} />
            <Route path="courses/edit/:id" element={<CourseBuilder />} />
            <Route path="payments" element={<PaymentApprovals />} />
            <Route path="users" element={<UserManager />} />
          </Route>
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
