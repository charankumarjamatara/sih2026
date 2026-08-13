import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import ReportIssue from './pages/ReportIssue';
import TrackComplaint from './pages/TrackComplaint';
import Dashboard from './pages/dashboard/Dashboard';
import Login from './pages/auth/Login';
import OfficerQueue from './pages/dashboard/OfficerQueue';
import RoadIntelligence from './pages/dashboard/RoadIntelligence';
import ProtectedRoute from './components/auth/ProtectedRoute';
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/track" element={<TrackComplaint />} />
          
          <Route path="/report" element={
            <ProtectedRoute>
              <ReportIssue />
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={['officer', 'department_admin', 'municipal_admin', 'super_admin']}>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard/queue" element={
            <ProtectedRoute allowedRoles={['officer', 'department_admin', 'municipal_admin', 'super_admin']}>
              <OfficerQueue />
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard/road-intelligence" element={
            <ProtectedRoute allowedRoles={['officer', 'department_admin', 'municipal_admin', 'super_admin']}>
              <RoadIntelligence />
            </ProtectedRoute>
          } />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default App;
