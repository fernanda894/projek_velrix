import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Preloader from './components/ui/Preloader';

// Route-based code splitting untuk performa optimal
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const TeamDetailPage = lazy(() => import('./pages/TeamDetailPage'));
const MemberWorkDetailPage = lazy(() => import('./pages/MemberWorkDetailPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#080808]">
      <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#71717A] animate-pulse">
        Loading Veltrix Studio...
      </span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <Layout>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/team/:slug" element={<TeamDetailPage />} />
            <Route path="/team/:slug/work/:workSlug" element={<MemberWorkDetailPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
