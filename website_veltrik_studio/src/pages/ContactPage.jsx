import React, { useEffect } from 'react';
import Contact from '../sections/Contact';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact — VELTRIX HOUSE';
  }, []);

  return (
    <div className="pt-16 sm:pt-20 bg-[#080808]">
      <Contact />
    </div>
  );
}
