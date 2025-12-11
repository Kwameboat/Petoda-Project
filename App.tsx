import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import { CONTACT_INFO } from './constants';

const ScrollToTop = () => {
  useEffect(() => {
    const handleHashChange = () => window.scrollTo(0, 0);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  return null;
};

// Custom Route Component
interface RouteProps {
  path: string;
  element: React.ReactNode;
}

const Route = ({ element }: RouteProps) => {
  return <>{element}</>;
};

// Custom Router Implementation
interface RoutesProps {
  children?: React.ReactNode;
}

const Routes = ({ children }: RoutesProps) => {
  const [route, setRoute] = useState(window.location.hash.slice(1).split('?')[0] || '/');

  useEffect(() => {
    const handleHashChange = () => {
      const path = window.location.hash.slice(1).split('?')[0] || '/';
      setRoute(path);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  let componentToRender = null;
  React.Children.forEach(children, (child) => {
    if (componentToRender) return;
    if (React.isValidElement(child)) {
      const props = child.props as any;
      if (props.path === route) {
        componentToRender = child;
      }
    }
  });

  return <>{componentToRender}</>;
};

const App = () => {
  return (
    <>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans text-slate-800">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/gallery" element={<Home />} /> {/* Redirect to home gallery for now */}
          </Routes>
        </main>
        <Footer />
        
        {/* Floating WhatsApp Button */}
        <a 
          href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
          target="_blank" 
          rel="noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110 flex items-center justify-center"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="css-i6dzq1"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
        </a>
      </div>
    </>
  );
};

export default App;