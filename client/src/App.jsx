import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import { ColorModeProvider } from './theme/ColorModeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import ProtectedRoute from './components/admin/ProtectedRoute.jsx';
import AdminLayout from './components/admin/AdminLayout.jsx';

import Home from './pages/Home.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import NotFound from './pages/NotFound.jsx';

import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import ProjectsManager from './pages/admin/ProjectsManager.jsx';
import SkillsManager from './pages/admin/SkillsManager.jsx';
import EducationManager from './pages/admin/EducationManager.jsx';
import CertificationsManager from './pages/admin/CertificationsManager.jsx';
import MessagesManager from './pages/admin/MessagesManager.jsx';
import SettingsManager from './pages/admin/SettingsManager.jsx';

function PublicLayout({ children }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
}

export default function App() {
  return (
    <ColorModeProvider>
      <BrowserRouter>
        <AuthProvider>
          <ScrollToTop />
          <Routes>
            {/* Public site */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route
              path="/projects/:slug"
              element={<PublicLayout><ProjectDetails /></PublicLayout>}
            />

            {/* Admin */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="projects" element={<ProjectsManager />} />
              <Route path="skills" element={<SkillsManager />} />
              <Route path="education" element={<EducationManager />} />
              <Route path="certifications" element={<CertificationsManager />} />
              <Route path="messages" element={<MessagesManager />} />
              <Route path="settings" element={<SettingsManager />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ColorModeProvider>
  );
}
