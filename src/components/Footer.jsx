import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About Us', id: 'about' },
    { label: 'Our Faculty', id: 'faculty' },
    { label: 'Courses', id: 'courses' },
    { label: 'Results', id: 'results' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Enroll Now', id: 'admission' },
    { label: 'Contact', id: 'contact' },
  ];

  const courses = [
    '8th–10th Foundation (State + CBSE)',
    '11th–12th JEE Preparation',
    '11th–12th NEET Preparation',
    '11th–12th MHT-CET',
    '11th–12th Nursing CET',
    '11th–12th General Science',
  ];

  const socials = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-blue-400 hover:border-blue-400' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-400 hover:border-pink-400' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-red-400 hover:border-red-400' },
  ];

  return (
    <footer className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[#030d1a]" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-red-700/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="vip-logo-ring w-12 h-12 rounded-xl flex items-center justify-center font-sora font-extrabold text-white text-xl">
                VP
              </div>
              <div>
                <div className="font-sora font-extrabold text-lg text-white leading-tight">
                  <span className="text-red-500">VIP</span> Coaching Classes
                </div>
                <div className="text-xs text-slate-500">JEE · NEET · MHT-CET · 8–12th</div>
              </div>
            </div>

            <p className="text-slate-400 text-sm font-dm leading-relaxed mb-2 italic">
              "The Season of Failure is the Best Time to Sow Seeds of Success"
            </p>
            <p className="text-slate-500 text-xs font-dm mb-5">
              "U Cannot Spell SUCCESS Without U"
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {socials.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className={`w-9 h-9 glass rounded-xl flex items-center justify-center text-slate-400 border border-transparent transition-all ${s.color}`}>
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sora font-bold text-white text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {navLinks.map(l => (
                <li key={l.id}>
                  <button onClick={() => scrollTo(l.id)}
                    className="text-slate-400 text-sm font-dm hover:text-red-400 transition-colors text-left">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-sora font-bold text-white text-sm mb-4 uppercase tracking-wider">Our Courses</h4>
            <ul className="space-y-2.5">
              {courses.map(c => (
                <li key={c}>
                  <button onClick={() => scrollTo('courses')}
                    className="text-slate-400 text-sm font-dm hover:text-red-400 transition-colors text-left">
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sora font-bold text-white text-sm mb-4 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-red-400 mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm font-dm leading-relaxed">
                  IRA Square, Vaibhav Complex-2, Block 31, Above Aai Sabhagruh, Butibori, Nagpur
                </span>
              </li>
              {['9595640005', '9730478980', '9823231161'].map(num => (
                <li key={num}>
                  <a href={`tel:${num}`} className="flex items-center gap-3 text-slate-400 hover:text-red-400 transition-colors text-sm font-dm">
                    <Phone size={13} className="text-red-400 shrink-0" />
                    {num.replace(/(\d{5})(\d{5})/, '$1 $2')}
                  </a>
                </li>
              ))}
              <li>
                <a href="mailto:subodhganvir9595@gmail.com"
                  className="flex items-center gap-3 text-slate-400 hover:text-red-400 transition-colors text-sm font-dm">
                  <Mail size={13} className="text-red-400 shrink-0" />
                  subodhganvir9595@gmail.com
                </a>
              </li>
            </ul>

            <button onClick={() => scrollTo('admission')}
              className="mt-5 btn-vip px-5 py-2.5 rounded-xl text-sm font-bold text-white w-full">
              <span>Apply for Admission</span>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-6" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs font-dm text-center sm:text-left">
            © {new Date().getFullYear()} VIP Coaching Classes, Butibori, Nagpur. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-slate-600 text-xs font-dm">Privacy Policy</span>
            <span className="text-slate-600 text-xs font-dm">Terms of Use</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
