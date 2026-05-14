import React, { useEffect, useRef, useState } from 'react';
import { Trophy, TrendingUp, Star, Award } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

// Real toppers from the uploaded result images
const toppers2025 = [
  { name: 'Nukul Bodekar', score: '87.17%', extra: 'MHT-CET 90%', course: '12th HSC 2025', emoji: '🥇', color: 'from-amber-400 to-orange-500' },
  { name: 'Sujal Tidke', score: '87.33%', extra: 'MHCET 92% (PCM)', course: '12th HSC 2025', emoji: '🥈', color: 'from-slate-300 to-slate-500' },
  { name: 'Shrawani Samarth', score: '85.00%', extra: 'MHCET 92% (PCB)', course: '12th HSC 2025', emoji: '🥉', color: 'from-amber-600 to-amber-800' },
  { name: 'Shreya Bawanthade', score: '75.00%', extra: 'MHCET 94% (PCB)', course: '12th HSC 2025', emoji: '⭐', color: 'from-azure-500 to-blue-600' },
  { name: 'Dewasthi Sonwane', score: '70.00%', extra: 'MHCET 91% (PCB)', course: '12th HSC 2025', emoji: '⭐', color: 'from-indigo-500 to-purple-600' },
  { name: 'Trisha Mhaiskey', score: '94%', extra: '10th CBSE', course: '10th CBSE 2025', emoji: '🏆', color: 'from-red-500 to-red-700' },
];

const toppers2025ssc = [
  { name: 'Rohini Deshmukh', score: '85.60%', extra: '10th SSC', course: '10th SSC 2025', emoji: '⭐', color: 'from-emerald-500 to-teal-600' },
  { name: 'Dipali Gahane', score: '85.40%', extra: '10th SSC', course: '10th SSC 2025', emoji: '⭐', color: 'from-azure-500 to-blue-600' },
  { name: 'Vipashya Pillewan', score: '83.80%', extra: '10th SSC', course: '10th SSC 2025', emoji: '⭐', color: 'from-indigo-500 to-purple-600' },
  { name: 'Rutuja Dekate', score: '87%', extra: '10th CBSE', course: '10th CBSE 2025', emoji: '🏆', color: 'from-amber-400 to-orange-500' },
  { name: 'Isha Chumurkar', score: '80%', extra: '10th CBSE', course: '10th CBSE 2025', emoji: '⭐', color: 'from-pink-500 to-rose-600' },
  { name: 'Nikita Mankar', score: '83.40%', extra: '10th SSC', course: '10th SSC 2025', emoji: '⭐', color: 'from-emerald-500 to-teal-600' },
];

const toppers2026 = [
  { name: 'Samyak Dhabarde', score: '85%', extra: 'MHT-CET 90%', course: '12th Result 2024', emoji: '🥇', color: 'from-amber-400 to-orange-500' },

  { name: 'Krishna Matlane', score: '80.93%', extra: 'MHT-CET 80.13%', course: '12th Result 2024', emoji: '🥈', color: 'from-slate-300 to-slate-500' },

  { name: 'Shrushti Chouhan', score: '73%', extra: 'MHT-CET 80.50%', course: '12th Result 2024', emoji: '🥉', color: 'from-amber-600 to-amber-800' },

  { name: 'Arya Dhobale', score: '72.83%', extra: 'MHT-CET 88%, B.Sc-Nursing 96.85%', course: '12th Result 2024', emoji: '⭐', color: 'from-azure-500 to-blue-600' },

  { name: 'Divya Kumbhare', score: '71.67%', extra: '10th English Medium', course: '10th Result 2024', emoji: '⭐', color: 'from-emerald-500 to-teal-600' },

  { name: 'Riya Chafale', score: '71%', extra: '10th English Medium', course: '10th Result 2024', emoji: '⭐', color: 'from-indigo-500 to-purple-600' },

  { name: 'Samiksha Chahande', score: '71%', extra: '10th English Medium', course: '10th Result 2024', emoji: '⭐', color: 'from-pink-500 to-rose-600' },

  { name: 'Janvi Ingole', score: '70.85%', extra: '10th English Medium', course: '10th Result 2024', emoji: '⭐', color: 'from-cyan-500 to-blue-600' },

  { name: 'Tanisha Sawarkar', score: '70%', extra: '10th English Medium', course: '10th Result 2024', emoji: '⭐', color: 'from-violet-500 to-fuchsia-600' },

  { name: 'Atharv Devhare', score: '70%', extra: '10th English Medium', course: '10th Result 2024', emoji: '⭐', color: 'from-orange-500 to-red-600' },

  { name: 'Arohi Rokade', score: '70%', extra: '10th English Medium', course: '10th Result 2024', emoji: '⭐', color: 'from-green-500 to-emerald-600' },

  { name: 'Anushka Rangari', score: '70%', extra: '10th English Medium', course: '10th Result 2024', emoji: '⭐', color: 'from-blue-500 to-indigo-600' },
];

const stats = [
  { value: 95, suffix: '%', label: 'Success Rate', icon: TrendingUp, color: 'from-red-600 to-red-800' },
  { value: 500, suffix: '+', label: 'Students Trained', icon: Star, color: 'from-amber-500 to-orange-500' },
  { value: 30, suffix: '+', label: 'Board Toppers', icon: Trophy, color: 'from-emerald-500 to-teal-600' },
  { value: 10, suffix: '+', label: 'Years Excellence', icon: Award, color: 'from-azure-500 to-blue-700' },
];

const CountUp = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = (ts) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / 1800, 1);
          setCount(Math.floor(p * target));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const TopperCard = ({ t }) => (
  <div className="flex items-center gap-3 p-4 reveal glass rounded-2xl card-hover">
    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-xl shrink-0 shadow-lg`}>
      {t.emoji}
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-bold text-white truncate font-sora">{t.name}</div>
      <div className="text-base font-extrabold stat-gold font-sora">{t.score}</div>
      {t.extra && <div className="text-xs truncate text-slate-500">{t.extra}</div>}
    </div>
  </div>
);

const Results = () => {
  const [activeYear, setActiveYear] = useState('2025');
  const sectionRef = useScrollReveal();
  const toppers = activeYear === '2025' ? [...toppers2025, ...toppers2025ssc] : toppers2026;

  return (
    <section id="results" ref={sectionRef} className="relative py-20 overflow-hidden lg:py-28">
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      <div className="absolute right-0 rounded-full top-1/4 w-80 h-80 bg-amber-500/5 blur-3xl" />
      <div className="absolute left-0 rounded-full bottom-1/4 w-80 h-80 bg-red-700/5 blur-3xl" />

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 glass-gold px-4 py-1.5 rounded-full mb-4">
            <Trophy size={12} className="text-amber-400" />
            <span className="text-xs font-bold tracking-widest uppercase text-amber-400">Our Shining Stars</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-white font-sora sm:text-4xl lg:text-5xl">
            Our Results <span className="gradient-text">Speak</span>
          </h2>
          <p className="max-w-2xl mx-auto mb-2 text-lg italic text-slate-400 font-dm">
            "Teachers open the door, but you must enter by yourself."
          </p>
          <p className="text-sm text-slate-500 font-dm">
            — VIP Coaching Classes motto
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 mb-14">
          {stats.map((s, i) => (
            <div key={i} className="p-5 text-center reveal glass rounded-2xl card-hover" style={{transitionDelay:`${i*80}ms`}}>
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-3`}>
                <s.icon size={18} className="text-white" />
              </div>
              <div className="mb-1 text-3xl font-extrabold font-sora sm:text-4xl stat-red">
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm text-slate-400 font-dm">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Year tabs */}
        <div className="flex justify-center gap-3 mb-8 reveal">
          {['2025', '2026'].map(yr => (
            <button key={yr} onClick={() => setActiveYear(yr)}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${activeYear === yr ? 'btn-vip text-white shadow-lg' : 'glass text-slate-400 hover:text-white'}`}>
              {yr} Results
            </button>
          ))}
        </div>

        {/* Result images */}
        <div className="grid grid-cols-1 gap-6 mb-10 md:grid-cols-2">
          <div className="overflow-hidden reveal-left img-card rounded-2xl p-6 md:p-10 h-[400px] 
  
  md:h-[600px] 
  lg:h-[800px]" >
            <img src={activeYear === '2025' ? '/images/img8.jpeg' : '/images/img25.jpg'}
              alt={`VIP Coaching ${activeYear} Results`}
              className="object-cover w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80" />
          </div>
          <div className="reveal-right">
            <h3 className="mb-4 text-lg font-bold text-white font-sora">
              🏆 {activeYear} <span className="gradient-text-blue">Toppers</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[560px] overflow-y-auto pr-1" style={{scrollbarWidth:'thin'}}>
              {toppers.map((t, i) => <TopperCard key={i} t={t} />)}
            </div>
          </div>
        </div>

        {/* Quote banner */}
        <div className="px-8 py-5 text-center reveal glass-gold rounded-2xl">
          <p className="mb-1 text-lg font-bold text-amber-400 font-sora">
            "There is No Failure — You Either WIN or LEARN" 🌟
          </p>
          <p className="text-sm text-slate-400 font-dm">VIP Coaching Classes · Butibori, Nagpur</p>
        </div>
      </div>
    </section>
  );
};
export default Results;