import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from '../ui/ScrollProgress';
import CustomCursor from '../ui/CustomCursor';
import PageTransition from '../ui/PageTransition';
import AIChat from '../AIChat';
import { useLenis } from '../../hooks/useLenis';

export default function Layout({ children }) {
  useLenis();

  return (
    <div className="relative min-h-screen bg-[#0B0B0A] text-[#F2EFE9] flex flex-col">
      {/* Subtle editorial film grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Top scroll progress hairline */}
      <ScrollProgress />

      {/* Desktop custom cursor */}
      <CustomCursor />

      {/* Fixed Navigation */}
      <Navbar />

      {/* Main Routed Content with Transition */}
      <main id="main-content" className="flex-1 w-full">
        <PageTransition>{children}</PageTransition>
      </main>

      {/* Minimal Oversized Footer */}
      <Footer />

      {/* Optional Floating VELTRIX AI Terminal */}
      <AIChat />
    </div>
  );
}
