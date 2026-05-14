import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); };
  const links = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Faculty', id: 'faculty' },
    { label: 'Courses', id: 'courses' },
    { label: 'Results', id: 'results' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ];
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 navbar-blur ${scrolled ? 'bg-navy-950/92 border-b border-white/5 shadow-2xl' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-3 group">
            <div className="vip-logo-ring w-11 h-11 rounded-xl flex items-center justify-center font-sora font-extrabold text-white text-lg shadow-lg">
              VP
            </div>
            <div className="text-left">
              <div className="font-sora font-extrabold text-base text-white leading-tight">
                <span className="text-red-500">VIP</span> Coaching Classes
              </div>
              <div className="text-xs text-slate-400">JEE · NEET · MHT-CET · 8th–12th</div>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <button key={l.id} onClick={() => scrollTo(l.id)}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-red-400 transition-colors rounded-lg hover:bg-white/5">
                {l.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:9595640005" className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-red-400 transition-colors">
              <Phone size={13} /><span>95956 40005</span>
            </a>
            <button onClick={() => scrollTo('admission')}
              className="btn-vip px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-lg">
              <span>Enroll Now</span>
            </button>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-white/10 transition-colors">
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-navy-900/98 border-t border-white/5 px-4 py-4 space-y-1">
          {links.map(l => (
            <button key={l.id} onClick={() => scrollTo(l.id)}
              className="w-full text-left px-4 py-3 text-sm font-medium text-slate-300 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors">
              {l.label}
            </button>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <a href="tel:9595640005"
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-slate-300 text-sm font-medium">
              <Phone size={15} /> 95956 40005
            </a>
            <button onClick={() => scrollTo('admission')}
              className="btn-vip w-full py-3 rounded-xl text-sm font-bold text-white">
              <span>Enroll Now</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
