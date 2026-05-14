import React from 'react';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const courses = [
  {
    emoji: '📗',
    title: 'Class 8th, 9th & 10th',
    subtitle: 'State Board + CBSE',
    desc: 'Complete foundation coaching for Class 8, 9 & 10 with all subjects. CBSE and State Board both covered. Strong base for competitive exams.',
    duration: '10 Months',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi / Marathi'],
    features: ['State + CBSE Board', 'All Subjects', 'Weekly Tests', 'Smart Board Classes'],
    color: 'from-azure-500 to-blue-700',
    bgGlow: 'rgba(14,165,233,0.07)',
    badge: 'Foundation Program',
    badgeColor: 'from-azure-500 to-blue-700',
  },
  {
    emoji: '🔬',
    title: 'Class 11th + 12th — JEE / NEET',
    subtitle: 'With Board Preparation',
    desc: 'Intensive JEE Main, JEE Advanced & NEET UG preparation alongside HSC Board coverage. IITian & Doctor guest faculty for entrance excellence.',
    duration: '24 Months',
    subjects: ['Physics', 'Chemistry', 'Mathematics (JEE)', 'Biology (NEET)', 'HSC Board'],
    features: ['IITian Guest Faculty', 'PYQ Modules', 'Mock Tests', 'Board + Entrance'],
    color: 'from-red-600 to-red-800',
    bgGlow: 'rgba(220,38,38,0.07)',
    badge: '⭐ Most Popular',
    badgeColor: 'from-red-600 to-red-800',
  },
  {
    emoji: '🏥',
    title: 'Class 11th + 12th — General Science',
    subtitle: 'MHT-CET · Nursing · CUET',
    desc: 'General Science stream with targeted preparation for MHT-CET, Nursing CET, AIIMS Nursing CET, CUET-UG and IISER Aptitude Test (IAT).',
    duration: '24 Months',
    subjects: ['Physics', 'Chemistry', 'Biology', 'MHT-CET Prep', 'Nursing CET'],
    features: ['MHT-CET Focused', 'Nursing CET', 'CUET-UG', 'IISER IAT'],
    color: 'from-emerald-500 to-teal-700',
    bgGlow: 'rgba(16,185,129,0.07)',
    badge: 'New Batch Open',
    badgeColor: 'from-emerald-500 to-teal-700',
  },
];

const Courses = () => {
  const sectionRef = useScrollReveal();
  return (
    <section id="courses" ref={sectionRef} className="relative py-20 overflow-hidden lg:py-28">
      <div className="absolute inset-0 bg-navy-900" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-700/3 rounded-full blur-3xl" />

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 glass-red px-4 py-1.5 rounded-full mb-4">
            <BookOpen size={12} className="text-red-400" />
            <span className="text-xs font-bold tracking-widest text-red-400 uppercase">Programs</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-white font-sora sm:text-4xl lg:text-5xl">
            Courses We <span className="gradient-text">Offer</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 font-dm">
            Carefully structured programs for Class 8 to 12 — Board, JEE, NEET and MHT-CET — all under one roof at Butibori.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {courses.map((c, i) => (
            <div key={i} className="relative reveal group card-hover" style={{transitionDelay:`${i*120}ms`}}>
              {/* Badge */}
              <div className={`absolute -top-3 left-6 z-10 px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${c.badgeColor} shadow-lg`}>
                {c.badge}
              </div>

              <div className="flex flex-col h-full overflow-hidden glass rounded-2xl"
                style={{background:`linear-gradient(135deg,${c.bgGlow},rgba(255,255,255,0.02))`}}>
                <div className={`h-1 bg-gradient-to-r ${c.color}`} />
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-2xl shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                      {c.emoji}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold leading-tight text-white font-sora">{c.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{c.subtitle}</p>
                    </div>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-slate-400 font-dm">{c.desc}</p>

                  <div className="mb-5">
                    <p className="mb-2 text-xs font-bold tracking-wider uppercase text-slate-500">Subjects</p>
                    <div className="flex flex-wrap gap-1.5">
                      {c.subjects.map(s => <span key={s} className="glass text-xs px-2.5 py-1 rounded-lg text-slate-300">{s}</span>)}
                    </div>
                  </div>

                  <div className="mb-5 grid grid-cols-2 gap-1.5">
                    {c.features.map(f => (
                      <div key={f} className="flex items-center gap-1.5 text-xs text-slate-400">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${c.color}`} /> {f}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 px-3 py-2 mb-6 glass rounded-xl w-fit">
                    <Clock size={13} className="text-slate-400" />
                    <span className="text-xs text-slate-400">Duration: <strong className="text-white">{c.duration}</strong></span>
                  </div>

                  <div className="mt-auto">
                    <button onClick={() => document.getElementById('admission')?.scrollIntoView({behavior:'smooth'})}
                      className={`w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r ${c.color} flex items-center justify-center gap-2 hover:opacity-90 hover:shadow-xl transition-all`}>
                      Apply Now <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center reveal">
          <p className="text-sm text-slate-500 font-dm">
            📞 Not sure which course? <button onClick={() => document.getElementById('admission')?.scrollIntoView({behavior:'smooth'})} className="font-semibold text-red-400 hover:underline">Book a free counseling session</button>
          </p>
        </div>
      </div>
    </section>
  );
};
export default Courses;
