
import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppStateProvider } from './context/AppState';
import { Layout } from './components/Layout';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Classes = lazy(() => import('./pages/Classes'));
const Membership = lazy(() => import('./pages/Membership'));
const Shop = lazy(() => import('./pages/Shop'));
const Trainers = lazy(() => import('./pages/Trainers'));
const Contact = lazy(() => import('./pages/Contact'));
const MemberPortal = lazy(() => import('./pages/MemberPortal'));

const App: React.FC = () => {
  return (
    <AppStateProvider>
      <Router>
        <Layout>
          <Suspense fallback={
            <div className="h-screen flex items-center justify-center bg-black">
              <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/classes" element={<Classes />} />
              <Route path="/membership" element={<Membership />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/trainers" element={<Trainers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/portal" element={<MemberPortal />} />
              {/* Additional pages */}
              <Route path="*" element={
                <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4">
                  <h1 className="text-9xl font-black text-red-600 opacity-20 oswald">404</h1>
                  <h2 className="text-4xl font-bold uppercase oswald italic -mt-10 mb-4">Lost in the Gym?</h2>
                  <p className="text-neutral-500 mb-8 max-w-md uppercase text-xs font-bold tracking-widest leading-loose">The page you're looking for doesn't exist. Probably somewhere in the weight room.</p>
                  <a href="#/" className="bg-red-600 text-white px-12 py-5 font-black uppercase tracking-widest rounded-none shadow-xl hover:bg-red-700 transition-all">Back to Home</a>
                </div>
              } />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </AppStateProvider>
  );
};

export default App;
