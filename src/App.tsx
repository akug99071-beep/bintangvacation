import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TourListPage from './pages/TourListPage';
import TourDetailPage from './pages/TourDetailPage';
import BlogListPage from './pages/BlogListPage';
import BlogDetailPage from './pages/BlogDetailPage';
import FAQPage from './pages/FAQPage';
import BookingPage from './pages/BookingPage';
import BookingConfirmPage from './pages/BookingConfirmPage';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import ToursListPage from './pages/admin/ToursListPage';
import TourFormPage from './pages/admin/TourFormPage';
import BookingsListPage from './pages/admin/BookingsListPage';
import BlogsListPage from './pages/admin/BlogsListPage';
import BlogGeneratorPage from './pages/admin/BlogGeneratorPage';
import FAQsListPage from './pages/admin/FAQsListPage';
import UsersListPage from './pages/admin/UsersListPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/tours" element={<TourListPage />} />
        <Route path="/tours/:id" element={<TourDetailPage />} />
        <Route path="/blog" element={<BlogListPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/faq" element={<FAQPage />} />

        {/* Booking Routes */}
        <Route path="/booking/:tourId" element={<BookingPage />} />
        <Route path="/booking/confirm" element={<BookingConfirmPage />} />

        {/* Auth Routes - Admin Only */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="tours" element={<ToursListPage />} />
          <Route path="tours/new" element={<TourFormPage />} />
          <Route path="tours/:id/edit" element={<TourFormPage />} />
          <Route path="bookings" element={<BookingsListPage />} />
          <Route path="blogs" element={<BlogsListPage />} />
          <Route path="blogs/generate" element={<BlogGeneratorPage />} />
          <Route path="faqs" element={<FAQsListPage />} />
          <Route path="users" element={<UsersListPage />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
