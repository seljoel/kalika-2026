import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';

export default function Layout() {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* Main content — offset for fixed nav */}
      <main className="flex-1 pt-16 pb-mobile-nav">
        <Outlet />
      </main>

      <Footer />
      {/* <MobileBottomNav /> */}
    </div>
  );
}
