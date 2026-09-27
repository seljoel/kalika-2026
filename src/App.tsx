  import { Routes, Route } from 'react-router-dom'
  import Layout from './components/layout/Layout'
  import HomePage from './pages/HomePage'
  import EventsPage from './pages/EventsPage'
  import EventDetailPage from './pages/EventDetailPage'
  import SchedulePage from './pages/SchedulePage'
  import ResultsPage from './pages/ResultsPage'
  import LeaderboardPage from './pages/LeaderboardPage'
  import AnnouncementsPage from './pages/AnnouncementsPage'
  import GuidelinesPage from './pages/GuidelinesPage'
  import ContactPage from './pages/ContactPage'

  // Admin
  import AdminLayout from './components/admin/AdminLayout'
  import ProtectedRoute from './components/admin/ProtectedRoute'
  import AdminLoginPage from './pages/admin/AdminLoginPage'
  import AdminDashboard from './pages/admin/AdminDashboard'
  import AdminEventsPage from './pages/admin/AdminEventsPage'
  import AdminResultsPage from './pages/admin/AdminResultsPage'
  import AdminAnnouncementsPage from './pages/admin/AdminAnnouncementsPage'
  import AdminAdminsPage from './pages/admin/AdminAdminsPage'
  import AdminCertificatesPage from './pages/admin/AdminCertificatesPage'

  export default function App() {
    return (
      <Routes>
        {/* ═══ Public Routes ═══ */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          {/* <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/guidelines" element={<GuidelinesPage />} />
          <Route path="/contact" element={<ContactPage />} /> */}
        </Route>

        {/* ═══ Admin Routes ═══ */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="events" element={<AdminEventsPage />} />
          <Route path="results" element={<AdminResultsPage />} />
          <Route path="announcements" element={<AdminAnnouncementsPage />} />
          <Route path="certificates">
            <Route path=":eventId" element={<AdminCertificatesPage />} />
          </Route>
          <Route
            path="admins"
            element={
              <ProtectedRoute requiredRole="super_admin">
                <AdminAdminsPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    )
  }
