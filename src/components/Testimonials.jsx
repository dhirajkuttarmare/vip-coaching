import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const testimonials = [
  { name: 'Nukul Bodekar', role: '12th Science – 87.17% | MHT-CET 90%', text: 'VIP Coaching Classes gave me the right direction. Dhiraj Sir\'s Biology classes and the smart board teaching made everything clear. The pre-planned schedule kept me on track the whole year!', rating: 5, emoji: '👨‍🎓', year: 'Batch 2024–25' },
  { name: 'Trisha Mhaiskey', role: '10th CBSE – 94%', text: 'The small batch size at VIP meant sir and mam always knew where I was struggling. The weekly tests and doubt sessions after class made my preparation really strong. Highly recommend!', rating: 5, emoji: '👩‍🎓', year: 'Batch 2024–25' },
  { name: 'Rohini Deshmukh', role: '10th SSC – 85.60%', text: 'VIP Coaching\'s meditation sessions before class genuinely helped me focus better. The faculty is excellent and so patient. My marks improved dramatically after joining here!', rating: 5, emoji: '👩‍🔬', year: 'Batch 2024–25' },
  { name: 'Riya Kumbhare', role: '12th Science – B.Sc Nursing CET 96.85%', text: 'I got 96.85% in Nursing CET thanks to VIP\'s targeted preparation. The teachers here understand exactly what the entrance exams need. Best coaching in Butibori without a doubt!', rating: 5, emoji: '🏥', year: 'Batch 2023–24' },
  { name: 'Samiksha Chahande', role: '10th English Medium – 82.60%', text: 'Sudha mam\'s Mathematics classes are exceptional. She makes every concept easy to understand. The CCTV classrooms feel safe and the environment is perfect for studying.', rating: 5, emoji: '👩‍💼', year: 'Batch 2023–24' },
];

const Testimonials = () => {
  const [cur, setCur] = useState(0);
  const [anim, setAnim] = useState(false);
  const sectionRef = useScrollReveal();

  const nav = (dir) => {
    if (anim) return;
    setAnim(true);
    setTimeout(() => { setCur(p => (p + dir + testimonials.length) % testimonials.length); setAnim(false); }, 200);
  };

  useEffect(() => {
    const t = setInterval(() => nav(1), 5500);
    return () => clearInterval(t);
  }, [cur]);

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      <div className="absolute inset-0 opacity-[0.02]"
        style={{backgroundImage:'radial-gradient(circle,rgba(220,38,38,1) 1px,transparent 1px)',backgroundSize:'40px 40px'}} />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 glass-red px-4 py-1.5 rounded-full mb-4">
            <Star size={12} className="text-amber-400" />
            <span className="text-xs font-bold text-red-400 uppercase tracking-widest">Student Reviews</span>
          </div>
          <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            What <span className="gradient-text">Students Say</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto font-dm">
            Real words from real students who transformed their academic journey at VIP Coaching Classes.
          </p>
        </div>

        <div className="reveal">
          <div className={`relative glass rounded-3xl p-8 sm:p-12 transition-opacity duration-200 ${anim ? 'opacity-0' : 'opacity-100'}`}>
            <div className="absolute top-6 right-8 text-red-500/10"><Quote size={80} /></div>
            <div className="flex gap-1 mb-5">
              {[...Array(testimonials[cur].rating)].map((_,i) => <Star key={i} size={16} className="text-amber-400 fill-amber-400" />)}
            </div>
            <p className="text-slate-200 text-lg sm:text-xl font-dm leading-relaxed mb-8 relative z-10">
              "{testimonials[cur].text}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-13 h-13 w-12 h-12 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-2xl shadow-lg">
                {testimonials[cur].emoji}
              </div>
              <div>
                <div className="font-sora font-bold text-white">{testimonials[cur].name}</div>
                <div className="text-red-400 text-sm font-medium">{testimonials[cur].role}</div>
                <div className="text-slate-500 text-xs mt-0.5">{testimonials[cur].year}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-7">
            <button onClick={() => nav(-1)} className="glass p-3 rounded-xl hover:bg-red-600/20 transition-colors text-slate-400 hover:text-red-400">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_,i) => (
                <button key={i} onClick={() => setCur(i)}
                  className={`rounded-full transition-all duration-300 ${i===cur?'w-8 h-2.5 bg-red-500':'w-2.5 h-2.5 bg-slate-600 hover:bg-slate-400'}`} />
              ))}
            </div>
            <button onClick={() => nav(1)} className="glass p-3 rounded-xl hover:bg-red-600/20 transition-colors text-slate-400 hover:text-red-400">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="text-center mt-10 reveal">
          <div className="inline-flex items-center gap-2 glass px-5 py-3 rounded-full">
            <span className="text-amber-400 font-bold font-sora">4.9</span>
            <div className="flex gap-0.5">{[...Array(5)].map((_,i)=><Star key={i} size={13} className="text-amber-400 fill-amber-400"/>)}</div>
            <span className="text-slate-400 text-sm">rated by parents & students · <span className="text-red-400 font-medium">100+ happy families</span></span>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
