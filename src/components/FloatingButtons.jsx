import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, X, ChevronUp } from 'lucide-react';

const FloatingButtons = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const h = () => setShowScroll(window.scrollY > 400);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <>
      {/* FAB group – bottom right */}
      <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3">
        {/* Expanded menu */}
        <div className={`flex flex-col items-end gap-2 transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
          <a href="https://wa.me/919823231161?text=Hi! I'm interested in admission at VIP Coaching Classes, Butibori."
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25d366] text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl hover:-translate-y-0.5 transition-transform"
            style={{ boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}>
            <MessageCircle size={14} className="fill-white" /> Chat on WhatsApp
          </a>
          <a href="tel:9595640005"
            className="flex items-center gap-2 bg-azure-500 text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl hover:-translate-y-0.5 transition-transform"
            style={{ boxShadow: '0 4px 20px rgba(14,165,233,0.4)' }}>
            <Phone size={14} /> Call: 95956 40005
          </a>
          <button onClick={() => { document.getElementById('admission')?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); }}
            className="flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl hover:-translate-y-0.5 transition-transform"
            style={{ boxShadow: '0 4px 20px rgba(220,38,38,0.4)' }}>
            📝 Enroll Now
          </button>
        </div>

        {/* Main FAB – WhatsApp */}
        <button onClick={() => setMenuOpen(!menuOpen)}
          className="whatsapp-pulse w-14 h-14 rounded-2xl bg-[#25d366] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
          style={{ boxShadow: '0 4px 30px rgba(37,211,102,0.5)' }}
          aria-label="Contact options">
          {menuOpen
            ? <X size={22} className="text-white" />
            : <MessageCircle size={26} className="text-white fill-white" />}
        </button>
      </div>

      {/* Scroll to top – bottom left */}
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 left-5 z-50 w-12 h-12 rounded-2xl glass-red flex items-center justify-center text-red-400 hover:text-white hover:bg-red-600 transition-all duration-300 ${showScroll ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
        aria-label="Scroll to top">
        <ChevronUp size={20} />
      </button>

      {/* Mobile sticky call bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
        <div className="flex">
          <a href="tel:9595640005"
            className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white font-bold text-sm py-3.5">
            <Phone size={16} /> Call Now
          </a>
          <a href="https://wa.me/919823231161?text=Hi! Interested in VIP Coaching admission."
            target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-[#25d366] text-white font-bold text-sm py-3.5">
            <MessageCircle size={16} className="fill-white" /> WhatsApp
          </a>
        </div>
      </div>
    </>
  );
};
export default FloatingButtons;
