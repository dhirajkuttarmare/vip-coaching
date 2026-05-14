import React, { useEffect, useRef } from 'react';
import { MessageCircle, ChevronDown, Users, TrendingUp, Award, Star, Zap } from 'lucide-react';

const Hero = () => {
  const starsRef = useRef(null);
  useEffect(() => {
    const c = starsRef.current; if (!c) return;
    const stars = [];
    for (let i = 0; i < 55; i++) {
      const s = document.createElement('div');
      const sz = Math.random() * 2.2 + 0.5;
      s.className = 'star';
      s.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation:twinkle ${2+Math.random()*4}s ${Math.random()*3}s ease-in-out infinite;opacity:${Math.random()*0.4+0.1}`;
      c.appendChild(s); stars.push(s);
    }
    return () => stars.forEach(s => s.remove());
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const badges = [
    { icon: Users, val: '500+', label: 'Students Trained', color: 'from-red-600 to-red-800' },
    { icon: TrendingUp, val: '95%', label: 'Success Rate', color: 'from-emerald-600 to-teal-700' },
    { icon: Award, val: '10+', label: 'Years Excellence', color: 'from-amber-500 to-orange-600' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden animated-bg">
      {/* Stars */}
      <div ref={starsRef} className="absolute inset-0 pointer-events-none" />

      {/* Orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-red-700/8 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-700/8 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay:'2s'}} />

      {/* Grid */}
      <div className="absolute inset-0 grid-overlay opacity-100" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-10">

          {/* LEFT – Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Top pill */}
            <div className="inline-flex items-center gap-2 glass-red px-4 py-2 rounded-full mb-5">
              <Zap size={13} className="text-red-400" />
              <span className="text-xs font-bold text-red-400 tracking-widest uppercase">Butibori's #1 Coaching Institute</span>
            </div>

            {/* VIP Logo large */}
            <div className="flex items-center gap-4 justify-center lg:justify-start mb-5">
              <div className="vip-logo-ring w-16 h-16 rounded-2xl flex items-center justify-center font-sora font-extrabold text-white text-2xl">
                VP
              </div>
              <div>
                <h1 className="font-sora text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  <span className="text-red-500">VIP</span> Coaching Classes
                </h1>
                <p className="text-slate-400 text-sm font-dm italic">
                  "The Season of Failure is the Best Time to Sow Seeds of Success"
                </p>
              </div>
            </div>

            {/* Main headline */}
            <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              Journey Towards Your<br />
              <span className="gradient-text">Bright Future 🚀</span>
            </h2>

            {/* Courses pill badges */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-6">
              {['JEE', 'NEET', 'MHT-CET', '8th–10th', '11th–12th', 'Nursing CET'].map(c => (
                <span key={c} className="glass px-3 py-1.5 rounded-lg text-xs font-bold text-slate-200 border border-red-500/20">
                  {c}
                </span>
              ))}
            </div>

            <p className="text-lg text-slate-400 font-dm mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Expert faculty, Smart Board teaching, small batches & proven results.
              <span className="text-red-400 font-semibold"> U Cannot Spell SUCCESS Without U!</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <button onClick={() => scrollTo('admission')}
                className="btn-vip px-8 py-4 rounded-2xl text-base font-bold text-white shadow-2xl flex items-center justify-center gap-2 group">
                <span>Enroll Now – Free Counseling</span>
                <Star size={16} className="fill-white group-hover:rotate-12 transition-transform" />
              </button>
              <a href="https://wa.me/919823231161?text=Hi! I'm interested in admission at VIP Coaching Classes, Butibori."
                target="_blank" rel="noopener noreferrer"
                className="btn-whatsapp px-8 py-4 rounded-2xl text-base font-bold text-white flex items-center justify-center gap-2">
                <MessageCircle size={18} /><span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              {badges.map((b, i) => (
                <div key={i} className="glass px-4 py-3 rounded-xl flex items-center gap-3 card-hover">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${b.color} flex items-center justify-center`}>
                    <b.icon size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="font-sora font-bold text-white text-sm">{b.val}</div>
                    <div className="text-xs text-slate-400">{b.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT – Classroom image + floating cards */}
          <div className="flex-1 flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-[440px]">
              {/* Glow behind */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-blue-600/20 rounded-3xl blur-2xl" />

              {/* Main image – classroom img7 (students studying) */}
              <div className="relative glass rounded-3xl overflow-hidden" style={{height:'380px'}}>
                <img
                  src="/images/img7.jpeg"
                  alt="VIP Coaching Classes – Students studying"
                  className="w-full h-full object-cover"
                  style={{objectPosition:'center top'}}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                {/* Bottom text on image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass rounded-xl px-4 py-2.5 text-center">
                    <p className="text-xs font-bold text-red-400 uppercase tracking-wider">VIP Coaching Classes · Butibori</p>
                    <p className="text-white text-sm font-semibold">JEE | NEET | MHT-CET | 8th–12th</p>
                  </div>
                </div>
              </div>

              {/* Floating badge top-right */}
              <div className="absolute -top-4 -right-4 glass px-3 py-2 rounded-xl flex items-center gap-2 shadow-xl animate-float">
                <span className="text-xl">🏆</span>
                <div>
                  <div className="text-xs font-bold text-white">95% Results</div>
                  <div className="text-xs text-slate-400">Every Year</div>
                </div>
              </div>

              {/* Floating badge bottom-left */}
              <div className="absolute -bottom-4 -left-4 glass px-3 py-2 rounded-xl flex items-center gap-2 shadow-xl animate-float" style={{animationDelay:'2s'}}>
                <span className="text-xl">📲</span>
                <div>
                  <div className="text-xs font-bold text-white">Smart Board</div>
                  <div className="text-xs text-slate-400">Teaching</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-14">
          <button onClick={() => scrollTo('about')}
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-red-400 transition-colors animate-bounce">
            <span className="text-xs font-medium">Scroll to explore</span>
            <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};
export default Hero;
