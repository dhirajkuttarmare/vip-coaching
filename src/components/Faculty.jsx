import React from 'react';
import { Star, CheckCircle2, BookOpen } from 'lucide-react';
import useScrollReveal from '../hooks/useScrollReveal';

const faculty = [
  {
    name: 'Dhiraj Sir',
    fullName: 'Dhiraj Kuttarmare',
    role: 'Director & Head Teacher',
    subject: 'Biology',
    experience: '11+ Years',
    desc: 'Director of VIP Coaching Classes & expert Biology teacher. Specializes in NEET prep with a passion for making life science concepts crystal clear.',
    image: '/images/img4.jpeg',
    imgPosition: 'top',
    color: 'from-red-600 to-red-800',
    badge: '👑 Founder & Director',
    badgeColor: 'from-red-600 to-red-800',
    highlights: ['NEET Expert', 'Biology Specialist', 'Meditation Guide'],
    rating: 5.0,
  },
  {
    name: 'Sanjay Sir',
    fullName: 'Sanjay Mhaiske',
    role: 'Senior Mathematics Faculty',
    subject: 'Mathematics',
    experience: '30+ Years',
    desc: '30 years of teaching Mathematics at board and competitive exam level. Known for making even the toughest calculus and algebra simple and scoring.',
    image: '/images/img15.jpeg',
    imgPosition: 'center',
    color: 'from-azure-500 to-blue-700',
    badge: '⭐ 30 Yrs Experience',
    badgeColor: 'from-azure-500 to-blue-700',
    highlights: ['JEE Mathematics', 'Board Specialist', 'Result-Oriented'],
    rating: 4.9,
  },
  {
    name: 'Sneha Mam',
    fullName: 'Sneha Bansod',
    role: 'Physics Faculty (11th–12th)',
    subject: 'Physics',
    experience: '9+ Years',
    desc: 'Expert in Physics for Class 11–12, JEE & NEET. Makes complex mechanics, optics and electricity concepts intuitive and exam-ready.',
    image: '/images/img16.jpeg',
    imgPosition: 'center',
    color: 'from-indigo-500 to-purple-700',
    badge: '🔬 Physics Expert',
    badgeColor: 'from-indigo-500 to-purple-700',
    highlights: ['JEE Physics', 'NEET Physics', 'Lab Practicals'],
    rating: 4.8,
  },

  /*
  {
    name: 'Bhudevi Mam',
    fullName: 'Bhudevi Parse',
    role: 'Chemistry Faculty (11th–12th)',
    subject: 'Chemistry',
    experience: '8+ Years',
    desc: '8 years of Chemistry teaching for board, JEE & NEET. Known for her systematic approach to Organic, Inorganic & Physical Chemistry.',
    image: '/images/img1.jpeg',
    imgPosition: 'top',
    color: 'from-emerald-500 to-teal-700',
    badge: '⚗️ Chemistry Expert',
    badgeColor: 'from-emerald-500 to-teal-700',
    highlights: ['Organic Chemistry', 'Inorganic', 'Physical Chem'],
    rating: 4.8,
  },
  {
    name: 'Madhu Mam',
    fullName: 'Madhu (Senior Faculty)',
    role: 'Physics & Chemistry (8th–10th)',
    subject: 'Physics & Chemistry',
    experience: '7+ Years',
    desc: 'Dedicated teacher for lower secondary (8th–10th) Physics and Chemistry. Makes foundational science strong and enjoyable for every student.',
    image: '/images/img8.jpeg',
    imgPosition: 'top',
    color: 'from-pink-500 to-rose-700',
    badge: '🌟 Foundation Expert',
    badgeColor: 'from-pink-500 to-rose-700',
    highlights: ['State & CBSE', 'Class 8–10', 'Foundation Building'],
    rating: 4.7,
  },
  {
    name: 'Sudha Mam',
    fullName: 'Sudha (Senior Faculty)',
    role: 'Mathematics (8th–10th)',
    subject: 'Mathematics',
    experience: '7+ Years',
    desc: 'Foundation Mathematics expert for Class 8–10. Builds strong arithmetic, algebra and geometry base so students excel in board exams.',
    image: '/images/img6.jpeg',
    imgPosition: 'center',
    color: 'from-amber-500 to-orange-600',
    badge: '📐 Maths Foundation',
    badgeColor: 'from-amber-500 to-orange-600',
    highlights: ['State & CBSE', 'Board Maths', 'Doubt Sessions'],
    rating: 4.7,
  },
  */
];

const trustBadges = ['Experienced Faculty','Separate Subject Experts','Personalized Attention','Proven Results'];

const Faculty = () => {
  const sectionRef = useScrollReveal();
  return (
    <section id="faculty" ref={sectionRef} className="relative py-20 overflow-hidden lg:py-28">
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      <div className="absolute left-0 rounded-full top-1/3 w-80 h-80 bg-red-700/5 blur-3xl" />
      <div className="absolute right-0 rounded-full bottom-1/3 w-80 h-80 bg-blue-700/5 blur-3xl" />

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 glass-red px-4 py-1.5 rounded-full mb-4">
            <BookOpen size={12} className="text-red-400" />
            <span className="text-xs font-bold tracking-widest text-red-400 uppercase">Our Team</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-white font-sora sm:text-4xl lg:text-5xl">
            Meet Our <span className="gradient-text">Expert Faculty</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg leading-relaxed text-slate-400 font-dm">
            Experienced, dedicated and passionate educators committed to taking every student to their full potential through personalized guidance and proven teaching methods.
          </p>
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {trustBadges.map((b, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full glass-red">
                <CheckCircle2 size={12} className="text-red-400" />
                <span className="text-xs font-semibold text-red-400">✔ {b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {faculty.map((f, i) => (
            <div key={i} className="relative overflow-hidden reveal group glass rounded-2xl card-hover"
              style={{transitionDelay:`${i*80}ms`}}>
              {/* Top color bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${f.color}`} />

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img src={f.image} alt={f.name}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  style={{objectPosition: f.imgPosition === 'top' ? 'top' : 'center'}} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                {/* Badge overlay */}
                <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${f.badgeColor} shadow-lg`}>
                  {f.badge}
                </div>
              </div>

              <div className="p-5">
                {/* Name + subject */}
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-base font-extrabold text-white font-sora">{f.name}</h3>
                    <p className="text-xs font-semibold text-red-400">{f.subject}</p>
                    <p className="text-xs text-slate-500">{f.role}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1 mb-1">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-amber-400">{f.rating}</span>
                    </div>
                    <div className="px-2 py-1 text-xs font-bold text-red-400 rounded-lg glass-red">{f.experience}</div>
                  </div>
                </div>

                <p className="mb-3 text-xs leading-relaxed text-slate-400 font-dm">{f.desc}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-1.5">
                  {f.highlights.map(h => (
                    <span key={h} className="px-2 py-1 text-xs rounded-md glass text-slate-300">{h}</span>
                  ))}
                </div>
              </div>
              {/* Hover glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 pointer-events-none`} />
            </div>
          ))}
        </div>

        {/* Director highlight */}
        <div className="mt-12 text-center reveal">
          <div className="inline-block max-w-xl px-8 py-5 glass-red rounded-2xl">
            <p className="text-sm font-medium text-red-400">
              🎓 Led by <strong className="text-white">Dhiraj Sir (Dhiraj Kuttarmare)</strong> — Director & Biology Faculty with 11+ years of experience in NEET and Board preparation, and founder of VIP Coaching Classes, Butibori.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Faculty;
