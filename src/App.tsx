import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Home } from '@/pages/Home';
import { Collection } from '@/pages/Collection';
import { ProductDetail } from '@/pages/ProductDetail';
import { Login } from '@/pages/Login';
import { DigitalLocker } from '@/pages/DigitalLocker';
import { LiveDrop } from '@/pages/LiveDrop';
import { Sustainability } from '@/pages/Sustainability';
import { TechSpecs } from '@/pages/TechSpecs';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const hideFooter = ['/login', '/locker', '/live-drop', '/tech-specs'].includes(location.pathname);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        {children}
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/locker" element={<DigitalLocker />} />
          <Route path="/innovations" element={<LiveDrop />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/tech-specs" element={<TechSpecs />} />
        </Routes>
      </Layout>
    </Router>
  );
}
